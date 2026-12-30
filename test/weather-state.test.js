import test from 'node:test';
import assert from 'node:assert/strict';
import { HABridge } from '../src/ha-bridge.js';
import { createHassFixture } from '../dev/fixtures.js';
test('weather units normalize and wind wraps over north',async()=>{
  const {normalizeWeather,blendBearing}=await import('../src/weather-state.js');
  const a=normalizeWeather({temperature:68,temperature_unit:'°F',wind_speed:36,wind_speed_unit:'km/h',visibility:10,visibility_unit:'km',pressure:1013,pressure_unit:'hPa'});
  assert.equal(a.temperature,20);assert.equal(a.wind_speed,10);assert.equal(a.visibility,10000);assert.equal(a.pressure,1013);
  assert.equal(blendBearing(359,1,.5),0);assert.equal(normalizeWeather({}).temperature,null);
});
test('disconnected weather expires but steady connected weather remains current',async()=>{
  const {WeatherState}=await import('../src/weather-state.js');let now=1000000;
  const hass=createHassFixture();const bridge=new HABridge();bridge.update(hass);const wx=new WeatherState(bridge,{now:()=>now});
  wx.update();now+=3600000;wx.update();assert.equal(wx.snapshot().quality,'current');
  hass.connection.connected=false;now+=900001;wx.update();assert.equal(wx.snapshot().quality,'stale');wx.dispose();
});
test('current rain vetoes an optimistic forecast and unavailable weather stays unknown',async()=>{
  const {WeatherState}=await import('../src/weather-state.js');let now=Date.now();const hass=createHassFixture('charging',{condition:'rainy',now});const bridge=new HABridge();bridge.update(hass);
  const wx=new WeatherState(bridge,{now:()=>now});wx.update();
  for(let i=0;i<3;i++)await wx.refreshForecast();
  assert.equal(wx.snapshot().condition,'rainy');
  hass.states['weather.home'].state='unavailable';wx.update();assert.equal(wx.snapshot().quality,'unknown');wx.dispose();
});
test('disposing a pending forecast clears its deadline and cannot publish a response',async()=>{
  const {WeatherState}=await import('../src/weather-state.js');const hass=createHassFixture(),bridge=new HABridge();bridge.update(hass);let publish=0;
  hass.callWS=()=>new Promise(()=>{});
  const wx=new WeatherState(bridge,{onChange:()=>publish++});wx.update();const pending=wx.refreshForecast();wx.dispose();await pending;
  assert.equal(publish,1);assert.equal(wx.inFlight,false);assert.equal(wx.timer,null);
});
test('Google Weather attribution is preferred over PirateWeather and met.no regardless of entity id',async()=>{
  const {WeatherState}=await import('../src/weather-state.js');const now=Date.now();const hass=createHassFixture('charging',{condition:'rainy',now});const stamp=new Date(now).toISOString();
  const add=(id,state,attributes)=>{hass.states[id]={entity_id:id,state,attributes,last_changed:stamp,last_updated:stamp};};
  add('weather.ambady','cloudy',{friendly_name:'Ambady',attribution:'Data from Google Weather',temperature:28.6,cloud_coverage:75,visibility:16,humidity:79});
  add('weather.pirateweather','fog',{friendly_name:'PirateWeather',attribution:'Powered by Pirate Weather',temperature:26.4,cloud_coverage:52,visibility:2.72,humidity:76,wind_speed:5.5,wind_gust_speed:5.4,dew_point:21.8,pressure:1011.5,ozone:244});
  add('weather.forecast_home','partlycloudy',{friendly_name:'Ambady',attribution:'Weather forecast from met.no, delivered by the Norwegian Meteorological Institute.',temperature:29,cloud_coverage:85.2,humidity:80,wind_speed:10.8,wind_bearing:295,pressure:1013.5,dew_point:25.2,uv_index:0});
  const bridge=new HABridge();bridge.update(hass);const wx=new WeatherState(bridge,{now:()=>now});wx.update();
  assert.equal(wx.snapshot().entityId,'weather.ambady');
  assert.equal(wx.snapshot().condition,'cloudy');
  assert.match(wx.snapshot().source,/Google Weather/);
  delete hass.states['weather.ambady'];bridge.update(hass);wx.update();
  assert.equal(wx.snapshot().entityId,'weather.pirateweather');
  delete hass.states['weather.pirateweather'];bridge.update(hass);wx.update();
  assert.equal(wx.snapshot().entityId,'weather.forecast_home');
  wx.dispose();
});
