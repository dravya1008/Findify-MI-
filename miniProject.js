   const profileSidebar = document.getElementById('profile-sidebar');
    const likeSidebar = document.getElementById('like-sidebar');
    const searchBar = document.getElementById('search-bar');
    const msgPage = document.getElementById('messages-page');
    const sections = document.querySelectorAll('.page-section');
    const projectFeed = document.getElementById('project-feed');
    const inviteList = document.getElementById('invite-list');

    const projects = [
      {name:'EcoTrack', user:'Aarav Mehta', skills:'React, Node.js', desc:'A platform for tracking carbon footprint.'},
      {name:'EduSpark', user:'Simran Kaur', skills:'Python, ML', desc:'AI tutor that personalizes study material.'},
      {name:'HealthSync', user:'Rohan Das', skills:'Flutter, Firebase', desc:'Health tracker that syncs with wearable devices.'},
      {name:'CodeMate', user:'Neha Gupta', skills:'HTML, CSS, JS', desc:'Find coding partners for hackathons!'}
    ];

    projects.forEach(p=>{
      const card=document.createElement('div');
      card.className='project-card';
      card.innerHTML=`
        <h3>${p.name}</h3>
        <p><strong>By:</strong> ${p.user}</p>
        <p><strong>Skills:</strong> ${p.skills}</p>
        <p>${p.desc}</p>
        <button onclick="sendInvite('${p.user}','${p.name}')">Invite to Team</button>
      `;
      projectFeed.appendChild(card);
    });

    window.sendInvite=function(user,project){
      likeSidebar.classList.add('active');
      const newInvite=document.createElement('div');
      newInvite.className='invite-card';
      newInvite.innerHTML=`
        <p><strong>Sent:</strong> Invite sent to <b>${user}</b> for project <b>${project}</b></p>
      `;
      inviteList.prepend(newInvite);
    }

    function showSection(id){
  // Hide all sections
  sections.forEach(sec => sec.style.display = "none");

  // Show only the selected one
  document.getElementById(id).style.display = "flex";

  // Hide message page if open
  msgPage.classList.remove('active');
}

    document.getElementById('nav-home').onclick=()=>showSection('home');
    document.getElementById('nav-about').onclick=()=>showSection('about');
        document.getElementById('nav-contest').onclick=()=>showSection('contest');
    document.getElementById('nav-contact').onclick=()=>showSection('contact');
    document.getElementById('nav-projects').onclick=()=>showSection('projects');

    document.getElementById('profile-btn').onclick = ()=> toggleSidebar(profileSidebar);
    document.getElementById('like-btn').onclick = ()=> toggleSidebar(likeSidebar);
    document.getElementById('search-btn').onclick = ()=> searchBar.classList.toggle('active');
    document.getElementById('msg-btn').onclick = ()=>{
      msgPage.classList.add('active');
      sections.forEach(sec=>sec.classList.remove('active'));
    };
    document.getElementById('home-btn').onclick = ()=> showSection('home');

    document.querySelectorAll('.close-btn').forEach(btn=>{
      btn.addEventListener('click', e=>{
        document.getElementById(e.target.dataset.close).classList.remove('active');
      });
    });

    function toggleSidebar(panel){
      document.querySelectorAll('.sidebar').forEach(s=>s.classList.remove('active'));
      panel.classList.toggle('active');
    }
function openForm(selectedContest){
  document.getElementById("registerForm").style.display = "block";
  document.getElementById("contestSelect").innerHTML =
      `<option value="${selectedContest}">${selectedContest}</option>`;
}

function closeForm(){
  document.getElementById("registerForm").style.display = "none";
}
function saveTab(){
    localStorage.setItem("openTab", "contest");
}

window.onload = () => {
    const tab = localStorage.getItem("openTab");
    if(tab){
        showSection(tab);
        localStorage.removeItem("openTab");
    }
};
