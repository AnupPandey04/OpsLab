import assert from 'node:assert/strict'
import {practicals} from './dist/practicals.js'
import {questions} from './dist/questions.js'
import {matches,mockSet} from './dist/exam.js'
assert.equal(practicals.length,11)
assert.equal(questions.length,180)
assert.equal(new Set(questions.map(q=>q.q)).size,180)
for (let i=0;i<11;i++){
 const p=practicals[i]
 for (const field of ['title','aim','setup','proof','clean'])assert(p[field].length>10)
 assert(p.steps.length>=5 && p.fix.length>=2)
 const related=questions.filter(q=>q.practical===i+1)
 assert(related.length && related.every(q=>q.unit===p.unit))
 console.log(p.name,p.steps.length+' steps',related.length+' related questions')
 assert(p.quiz.length===3)
 for(const [q,a,why] of p.quiz){
   assert(q&&why&&a)
   assert(matches(a,'  '+a.split('|')[0].toUpperCase()+'  '))
   assert(!matches(a,'')&&!matches(a,'unrelated'))
 }
 for(const [title,body,...examples] of p.steps){
   assert(title&&body)
   for (const [label,src] of examples){
    assert(label&&src)
    if(label.endsWith('.json'))JSON.parse(src)
   }
 }
}
assert(questions.every(q=>q.topic&&q.a?.length>50&&q.q?.length>10))
for (let k=0;k<50;k++){
 const set=mockSet()
 assert.equal(new Set(set).size,12)
 for(let unit=1;unit<=6;unit++){
  assert.equal(questions.filter(q=>q.unit===unit).length,30)
  assert.equal(set.filter(id=>questions[id].unit===unit).length,2)
 }
}
console.log('Validated 11 practicals, 33 answer sets, 180 unique viva questions and 50 balanced mock sets.')
