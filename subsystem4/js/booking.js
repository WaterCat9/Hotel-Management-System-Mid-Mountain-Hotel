const initData = [
    {name:"KTV Private Room",type:"open",text:"Open",tip:"Available for booking"},
    {name:"SPA Treatment Room",type:"open",text:"Open",tip:"Available for booking"},
    {name:"Gym",type:"open",text:"Open",tip:"Available for booking"},
    {name:"Swimming Pool",type:"open",text:"Open",tip:"Available for booking"},
    {name:"Cards Room",type:"open",text:"Open",tip:"Available for booking"}
];
let facList = JSON.parse(localStorage.getItem('facData')) || initData;
let selectIndex = null;

function renderOpt(){
    let html = '';
    facList.forEach((item,i)=>{
        // 只展示设施名字，删除【状态】文字
        html += `
        <div class="opt">
            <input type="radio" name="fac" value="${i}" id="f${i}" onclick="selectIndex=${i}">
            <label for="f${i}">${item.name}</label>
        </div>`
    })
    document.getElementById('optionBox').innerHTML = html;
}

//预订占用
function bookFac(){
    if(selectIndex===null){alert("Please select one facility first!");return}
    facList[selectIndex].type = 'busy';
    facList[selectIndex].text = 'In Use';
    facList[selectIndex].tip = 'Occupied by reservation, off-peak available';
    saveData();
    location.href="success.html";
}
function cancelBook(){
    if(selectIndex===null){alert("Please select one facility first!");return}
    facList[selectIndex].type = 'open';
    facList[selectIndex].text = 'Open';
    facList[selectIndex].tip = 'Available for booking';
    saveData();
    location.href="cancel.html";
}

function saveData(){
    localStorage.setItem('facData',JSON.stringify(facList));
}

renderOpt();