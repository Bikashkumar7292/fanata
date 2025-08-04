var tl=gsap.timeline({
    scrollTrigger:{
        trigger:".two",
        start:"0% 100%",
        end:"70% 50%",
        scrub:"true",
        // markers:true,
    }
})
tl.to("#fanta",{
    top:"130%",
    left:"0%",
    width:"20%",
},'orange')
tl.to("#or1",{
    top:"160%",
    left:"20%",
},'orange')
tl.to("#or2",{
    width:"30%",
    top:"170%",
    left:"70%",
},'orange')
tl.to("#lf1",{
    width:"20%",
    top:"100%",
    left:"80%",
},'orange')
tl.to("#lf2",{
    width:"10%",
    rotate:"360deg",
    top:"100%",
    left:"0%",
},'orange')
var tl2=gsap.timeline({
    scrollTrigger:{
        trigger:".three",
        start:"0% 95%",
        end:"70% 50%",
        scrub:"true",
        // markers:true,
    }
},'cola')
tl2.from("#leman",{
    rotate:"-90deg",
    left:"-30%",
    top:"75%",

},'cola')
tl2.from("#cola",{
    rotate:"360deg",
    left:"110%",
    top:"90%",

},'cola')
tl2.to("#fanta",{
    top:"220%",
    width:"25%",
    left:"38%",
},'cola')
tl2.to("#or1",{
    top:"200%",
    width:"15%",
    left:"50%",
},'cola')
tl2.from("#sprite",{
 rotate:"-180deg",
    left:"0%%",
    top:"60%",
},'cola')
tl2.to("#leman2",{
    rotate:"90deg",
    left:"80%",
    top:"8%",

},'cola')

