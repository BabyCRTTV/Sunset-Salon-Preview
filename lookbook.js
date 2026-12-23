const clients=[
 ['Look 01','Copper hour','A straight espresso cut gives way to copper curls. A red lip and black jacket finish the look.','straight dark hair','copper curls'],
 ['Look 02','Gold rush','Twists add height above the fade. A gold palm shirt picks up the amber in his eyes.','a close buzz cut','twists and a gold shirt'],
 ['Look 03','Honey waves','A dark pixie becomes long golden waves with vanilla tips. Berry lipstick brings out the turquoise top.','a dark pixie cut','golden waves'],
 ['Look 04','Silver screen','A short brown crop grows into silver curtains. A brow stud catches the studio light.','a short brown crop','silver curtains']
]
const $=s=>document.querySelector(s),tabs=$('.tabs')
function choose(i){
 const [name,title,detail,start,end]=clients[i]
 for(const [n,el] of [...tabs.children].entries())el.setAttribute('aria-pressed',i===n)
 $('.caption h3').textContent=title
 $('.caption p').textContent=detail
 for(const [n,kind] of ['before','after'].entries()){
  const img=$('.'+kind)
  img.src='look-'+i+'-'+n+'.webp'
  img.alt=name+' with '+(n?end:start)
 }
 $('input').value=44
 update()
}
for(const [i,[name]] of clients.entries()){
 const button=document.createElement('button')
 button.textContent=name
 button.onclick=()=>choose(i)
 tabs.append(button)
}
function update(){
 $('.compare').style.setProperty('--pos',$('input').value+'%')
 $('input').setAttribute('aria-valuetext',$('input').value+'% before')
}
$('input').oninput=update
choose(0)
const audio=$('audio'),control=$('#play')
function playing(){
 const on=!audio.paused
 control.setAttribute('aria-pressed',on)
 control.setAttribute('aria-label',on?'Pause After Hours':'Play After Hours')
 $('#track').textContent=on?'After Hours':'Play soundtrack'
}
control.onclick=async()=>{
 if(!audio.paused)return audio.pause()
 try{await audio.play()}catch{$('#track').textContent='Retry audio'}
}
audio.onplay=audio.onpause=audio.onended=playing
$('#enlarge').onclick=()=>$('dialog').showModal()
$('dialog').onclick=()=>$('dialog').close()
