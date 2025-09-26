/*
** what is async?
** what is await?
** how asyn and await work behind the scences?
** Examples of using async/await
** Error handling in async/await
** interviews
** async/await vs promises .then/.catch

*/

//async/await combo is used to handle promises in a better way
//async always returns a promise
//await is a keyword that can be used inside an async function only
//await makes the function wait until the promise is resolved or rejected
//await can be used to make the code look synchronous

//example of async function
async function f1(){
    return "hello";
}

const p = new Promise(function (resolve,reject){
    resolve("promise resolved successfully")
})

const p1 = new Promise(function (resolve,reject){
    setTimeout(()=> {
        resolve("promise resolved after 10 secs")
    }, 20000);
})

const p2 = new Promise(function (resolve,reject){
    setTimeout(() => {
        resolve("promise resolved after 20 secs")
    }, 10000);
})

//normal way to handle this promise
function getData(){
    p.then((res) => console.log(res));
}

getData();

//handle this promise through async/await
async function handlePromise(){
    const val = await p;
    console.log(val);

    const val1 = await p1;
    console.log("sajjad")
    console.log(val1);

    const val2 = await p2;
    console.log("sajjad");
    console.log(val2);
}

handlePromise();
