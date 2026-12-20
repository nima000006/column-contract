import test from 'node:test';
import assert from 'node:assert/strict';
import {compare,validate,exportTS} from './contract.ts';
const a=[{id:'one',label:'اول',field:'a'},{id:'two',label:'Second',field:'b'}];
test('translated labels and reversed order preserve mapping',()=>assert.deepEqual(compare(a,a.toReversed().map(x=>({...x,label:'translated'}))),{differences:[],sameOrder:false}));
test('stable ID detects remapping and missing columns',()=>assert.deepEqual(compare(a,[{...a[0],field:'bad'}]).differences,['one: a → bad','two: missing in B']));
test('validation rejects duplicate ids and empty rows',()=>{assert.equal(validate([...a,a[0]]),false);assert.equal(validate([]),false);assert.equal(validate(a),true)});
test('export retains Unicode and both original orders',()=>{let s=exportTS(a,a.toReversed());assert.match(s,/اول/);assert.match(s,/tableA = \[\s*\{\s*"id": "one"/);assert.match(s,/tableB = \[\s*\{\s*"id": "two"/)});
