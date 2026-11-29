import test from 'node:test';
import assert from 'node:assert/strict';
import {analyticsScriptPath,isPublicAnalyticsUrl} from '../src/lib/beta.ts';
test('analytics accepts public canonical pages only',()=>{for(const p of ['/','/play','/play/brain-sync','/privacy','/feedback']) assert.equal(isPublicAnalyticsUrl(`https://banterbox.vercel.app${p}`),true);});
test('analytics rejects private URLs, queries, hashes, other hosts and malformed URLs',()=>{for(const url of ['https://banterbox.vercel.app/play/lobby','https://banterbox.vercel.app/play/lobby#abc','https://banterbox.vercel.app/play?token=abc','https://banterbox.vercel.app/#secret','https://evil.example/play','https://banterbox.vercel.app.evil.example/play','/play',null])assert.equal(isPublicAnalyticsUrl(url),false);});
test('analytics script must be a same-origin path without traversal',()=>{for(const value of [undefined,'https://evil.example/script.js','//evil.example/script.js','/_vercel/../script.js','/_vercel/insights/script.js?x=1','/script.js'])assert.equal(analyticsScriptPath(value),null);assert.equal(analyticsScriptPath('/_vercel/insights/script.js'),'/_vercel/insights/script.js');});
