// use of global.OCTimer to measure speed of scripts
// the results are collected in memory, much faster than logging
// gs.info -> avg 0,5 ms

function myFunction1(){ // create a log message 
    gs.info("Just a log message");  
}
function myFunction2(){ // multiply two number 
    var num = 1024 * 1024;
}

var timer = new global.OCTimer();

var i = 0;
while (i < 100) {    // invoke 100 times 
    timer.start("counter1");
    myFunction1();
    timer.stop("counter1");

    timer.start("counter2");
    myFunction2();
    timer.stop("counter2");

    i++;
}

gs.info(timer.result());  // show the results 
