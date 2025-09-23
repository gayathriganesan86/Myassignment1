function launchBrowser(browserName){
if(browserName ==="chrome"){
    console.log('Launching chrome browser');
} else if ( browserName === "firefox"){
    console.log("launching firefox browser");
} else if (browserName ==="edge"){
     console.log("Launching the edge browser");
} else {
    console.log("Unsupported Browser");
}
}
launchBrowser("chrome");
launchBrowser("firefox");
launchBrowser("edge");