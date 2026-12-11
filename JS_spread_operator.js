// sprad operator and structured clone demo

const original = {
    user : 'Anna',
    prefs : {
        theme : 'dark',
        tags_obj : {tags: ['js', 'web']},
    },
};

console.log(original)

//Spread, shallow copy
const spreadCopy = { ... original};
spreadCopy.prefs.theme = 'light';
spreadCopy.prefs.tags_obj.tags.push('ts');

// console.log(spreadCopy);
// console.dir(spreadCopy);
 //console.table(spreadCopy);

const deepCopy = structuredClone(original);
deepCopy.prefs.theme = 'system';
deepCopy.prefs.tags_obj.tags.pop();
console.table(spreadCopy);
console.log(deepCopy);
console.log(JSON.stringify(deepCopy, null, 2));

