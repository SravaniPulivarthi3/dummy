// // function processSingleOrder(orderId){
// //     return new Promise(resolve=>{
// //         const processTime=500+Math.random()*100+2000;
// //         setTimeout(()=>{
// //             resolve({
// //                 orderId,
// //                 status:'processed',
// //                 processTime:Math.round(processTime)
// //             });
// //         },processTime);
// //     });
// // }
// // const orderBatch=['order101','order102','order103','order104'];
// // Promise.race(orderBatch.map(processSingleOrder))
// // .then(results=>{
// //     console.log('All orders processed:');
// //     console.table(results);
// //     //const totalTime=results.reduce((sum,order)=>
// //         //sum+order.processTime,0);
// //     //console.log(`Total processing time:${totalTime}ms`);
// // })
// // .catch(error=>{
// //     console.error('Batch processing failed:',error);
// // });


// const obj='{"name":"pinky","age":5000}'
// const output=JSON.stringify(obj)
// console.log(output.name)


