import test from 'node:test';
import assert from 'node:assert/strict';
import { createSignupHandler } from '../lib/signup.mjs';
import deployedHandler from '../api/subscribe.mjs';

const entries = new Set();
let calls = 0;
const handler = createSignupHandler(async email => { calls++; entries.add(email); });
async function request(body, opts = {}, handle = handler) {
  const req = {method:'POST', headers:{host:'cypherico.example',origin:'https://cypherico.example','content-type':'application/x-www-form-urlencoded'},body,...opts};
  const res = {headers:{},code:0,setHeader(k,v){this.headers[k]=v;},status(c){this.code=c;return this;},json(value){this.value=value;return this;}};
  await handle(req,res); return res;
}
test('normalizes and saves, with same response for duplicate', async () => {
  const a=await request('email=%20Test%40Example.com%20');
  const b=await request({email:'test@example.com'});
  assert.equal(a.code,200); assert.deepEqual(a.value,b.value);
  assert.deepEqual([...entries],['test@example.com']);
  assert.equal(a.headers['Cache-Control'],'no-store');
});
test('invalid inputs, bot field, wrong method and origin never reach storage', async () => {
  const before=calls;
  for(const body of ['email=invalid','email=a%40b%40c.com',{email:['a@b.com']},'email='+ 'a'.repeat(4097)]) assert.ok((await request(body)).code>=400);
  assert.equal((await request('email=bot%40example.com&bot-field=bot')).code,200);
  assert.equal((await request('email=a%40b.com',{method:'GET'})).code,405);
  assert.equal((await request('email=a%40b.com',{headers:{host:'cypherico.example',origin:'https://other.example'}})).code,403);
  assert.equal((await request('email=a%40b.com',{headers:{'content-type':'text/plain'}})).code,415);
  assert.equal(calls,before);
});
test('database errors return generic failure, not success', async () => {
  const res=await request('email=a%40b.com',{},createSignupHandler(async()=>{throw new Error('secret');}));
  assert.equal(res.code,503); assert.equal(res.value.ok,false); assert.ok(!JSON.stringify(res.value).includes('secret'));
});
test('production handler fails safely if database not configured', async () => {
  const previous=process.env.DATABASE_URL;
  delete process.env.DATABASE_URL;
  try {assert.equal((await request('email=a%40b.com',{},deployedHandler)).code,503);}
  finally {if(previous!==undefined)process.env.DATABASE_URL=previous;}
});
