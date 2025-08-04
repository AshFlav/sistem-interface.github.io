// Ash's System Interface JavaScript - Complete Version

// ==================== CORE SYSTEM FUNCTIONS ====================

function showContent(tabName) {
    // Hide all content
    const contents = document.querySelectorAll('.content');
    contents.forEach(content => content.classList.remove('active'));
    
    // Remove active from all tabs
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Show selected content
    document.getElementById(tabName).classList.add('active');
    
    // Add active to clicked tab
    event.target.classList.add('active');
}

function showVehicleContent(tabName) {
    // Hide all vehicle subcontent
    const subcontents = document.querySelectorAll('.vehicle-subcontent');
    subcontents.forEach(content => content.classList.remove('active'));
        
    // Remove active from all subtabs
    const subtabs = document.querySelectorAll('.subtab');
    subtabs.forEach(tab => tab.classList.remove('active'));
        
    // Show selected subcontent
    document.getElementById(tabName).classList.add('active');
        
    // Add active to clicked subtab
    const clickedSubtab = document.querySelector(`.subtab[onclick="showVehicleContent('${tabName}')"]`);
    if (clickedSubtab) {
        clickedSubtab.classList.add('active');
    }
}

// ==================== RELATIONSHIP SYSTEM ====================

let relationships = {
    vassago: 6,
    stolas: 3,
    andrealphus: 1,
    asmodeus: 4
};

function relationshipEvent(character, change) {
    relationships[character] = Math.max(0, Math.min(10, relationships[character] + change));
    updateHearts(character);
    
    const actions = change > 0 ? ['spent quality time', 'had meaningful conversation', 'showed support'] : 
                                ['had disagreement', 'disappointed', 'created tension'];
    const action = actions[Math.floor(Math.random() * actions.length)];
    
    showNotification(`Relationship with ${character}: ${action} (${relationships[character]}/10)`);
}

function updateHearts(character) {
    const hearts = document.querySelectorAll(`#${character}-hearts .relationship-heart`);
    hearts.forEach((heart, index) => {
        if (index < relationships[character]) {
            heart.classList.add('filled');
        } else {
            heart.classList.remove('filled');
        }
    });
}

// ==================== RANDOM EVENTS SYSTEM ====================

function generateRandomEvent() {
    const events = [
        '📰 Hell Daily News features your business success',
        '🎭 Invited to exclusive Goetia masquerade ball',
        '⚡ Discovered new magical ability during meditation',
        '🚗 Your Porsche sets new Hell land speed record',
        '💌 Received love letter from secret admirer',
        '🔮 Fortune teller predicts major life change',
        '🍷 Attended lavish Hell wine tasting event',
        '🎨 Commissioned for royal portrait by Hell artist'
    ];
    
    const event = events[Math.floor(Math.random() * events.length)];
    document.getElementById('random-event').innerHTML = event;
}

function generateCrisis() {
    const crises = [
        '💥 BREAKING: Assassination attempt on Vassago!',
        '⚔️ Hell civil war threatens your business empire',
        '👑 Goetia council questions your authority',
        '🔥 Your main Hell factory caught fire',
        '💸 Economic recession hits Hell markets hard',
        '🕵️ Andrealphus plots against your engagement',
        '⚖️ You\'re summoned to testify in demon court',
        '🌪️ Interdimensional storm disrupts Hell travel'
    ];
    
    const crisis = crises[Math.floor(Math.random() * crises.length)];
    document.getElementById('random-event').innerHTML = crisis;
    document.getElementById('random-event').style.color = '#ff4444';
    
    setTimeout(() => {
        document.getElementById('random-event').style.color = '#cccccc';
    }, 3000);
}

// ==================== MISSION SYSTEM ====================

function updateMission(missionId, progress) {
    const progressBar = document.getElementById(`${missionId}-progress`);
    const currentProgress = parseInt(progressBar.style.width) || 0;
    const newProgress = Math.min(100, currentProgress + progress);
    
    progressBar.style.width = `${newProgress}%`;
    progressBar.textContent = `${newProgress}%`;
    
    if (newProgress === 100) {
        document.getElementById(missionId).classList.add('mission-completed');
        showNotification(`Mission completed! 🎉`);
    }
}

function completeMission(missionId) {
    const missionEl = document.getElementById(missionId);
    missionEl.classList.remove('mission-active');
    missionEl.classList.add('mission-completed');
    
    const progressBar = document.getElementById(`${missionId}-progress`);
    progressBar.style.width = '100%';
    progressBar.textContent = '100%';
    
    // Add rewards
    showNotification(`Mission completed! Rewards: +$H 50,000,000, +1 Skill Point`);
}

function addNewMission() {
    const missions = [
        {title: '🎯 Eliminate Business Rival', desc: 'Bankrupt competitor through legal means', progress: 0},
        {title: '💍 Plan Engagement Party', desc: 'Organize grand Hell celebration', progress: 0},
        {title: '🔬 Research New Technology', desc: 'Develop Hell-Earth portal system', progress: 0},
        {title: '🛡️ Strengthen Security', desc: 'Hire elite demon bodyguards', progress: 0},
        {title: '📚 Learn Ancient Magic', desc: 'Master forbidden Hell spells', progress: 0}
    ];
    
    const mission = missions[Math.floor(Math.random() * missions.length)];
    showNotification(`New mission available: ${mission.title}`);
}

// ==================== TIMELINE SYSTEM ====================

function addTimelineEvent() {
    const events = [
        'Made important political decision',
        'Had romantic moment with Vassago',
        'Completed major business deal',
        'Discovered new magical ability',
        'Survived assassination attempt',
        'Attended Goetia royal ceremony'
    ];
    
    const event = events[Math.floor(Math.random() * events.length)];
    const timeline = document.getElementById('timeline-container');
    const dayCount = timeline.children.length + 135;
    
    const newEvent = document.createElement('div');
    newEvent.className = 'timeline-event';
    newEvent.innerHTML = `
        <strong>Day ${dayCount}:</strong> ${event}
        <div style="font-size: 10px; color: #888;">Recent event - Impact on story progression</div>
    `;
    
    timeline.appendChild(newEvent);
    timeline.scrollTop = timeline.scrollHeight;
}

function viewFullTimeline() {
    const fullTimelineEvents = [
        {day: 1, event: "Reincarnated as Green Parrot Demon in Hell", type: "important", detail: "Major life change - New identity acquired"},
        {day: 3, event: "First exploration of Hell's business district", type: "normal", detail: "Economic reconnaissance - Learning Hell's economy"},
        {day: 7, event: "Acquired first Hell business license", type: "normal", detail: "Legal foundation - Business empire begins"},
        {day: 12, event: "Met minor demon investors", type: "normal", detail: "Network building - Initial contacts established"},
        {day: 15, event: "First meeting with Prince Vassago", type: "important", detail: "Relationship started - Political alliance formed"},
        {day: 18, event: "Purchased first Hell corporation", type: "normal", detail: "Business expansion - $H 500 million investment"},
        {day: 22, event: "Attended first Goetia political gathering", type: "normal", detail: "Social integration - Hell nobility introduction"},
        {day: 28, event: "Discovered time manipulation abilities", type: "important", detail: "Power awakening - Supernatural skills manifested"},
        {day: 35, event: "Second date with Prince Vassago", type: "normal", detail: "Romance development - Growing closer"},
        {day: 42, event: "Survived first assassination attempt", type: "important", detail: "Political danger - Made enemies in Hell"},
        {day: 47, event: "Engagement announcement with Vassago", type: "important", detail: "Status elevated - Hell nobility recognition"},
        {day: 52, event: "Acquired Porsche CGT and modified it", type: "normal", detail: "Vehicle upgrade - 2800HP Hell-tuned beast"},
        {day: 58, event: "Met Prince Stolas at royal banquet", type: "normal", detail: "Political networking - Future ally identified"},
        {day: 65, event: "Hell stock market manipulation success", type: "normal", detail: "Economic victory - $H 50 billion profit"},
        {day: 73, event: "Started Hell business empire expansion", type: "important", detail: "Economic influence began - First major investment"},
        {day: 80, event: "Learned dimensional summoning magic", type: "normal", detail: "Magical development - Advanced spell mastery"},
        {day: 87, event: "First major business rival eliminated", type: "normal", detail: "Economic warfare - Competitor bankrupted legally"},
        {day: 94, event: "Wedding planning with Vassago begins", type: "normal", detail: "Romance progression - Future planning"},
        {day: 101, event: "Discovered Andrealphus's plots", type: "important", detail: "Political intelligence - Threat identified"},
        {day: 108, event: "Acquired 30% of Hell's media corporations", type: "normal", detail: "Information control - Media empire established"},
        {day: 115, event: "Mastered vehicular expertise fully", type: "normal", detail: "Skill development - Racing legend status"},
        {day: 122, event: "Hell Economic Council invitation", type: "important", detail: "Political recognition - Major influence acknowledged"},
        {day: 128, event: "Vassago's family accepts engagement", type: "normal", detail: "Family approval - Social barrier removed"},
        {day: 134, event: "Stolas trial crisis emerges", type: "important", detail: "Political crisis - Intervention required"},
    ];
    
    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.id = 'full-timeline-modal';
    modalOverlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.95);
        z-index: 2000;
        overflow: hidden;
        display: flex;
        flex-direction: column;
    `;
    
    // Create scrollable content container
    const scrollContainer = document.createElement('div');
    scrollContainer.style.cssText = `
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
        padding: 20px;
        box-sizing: border-box;
    `;
    
    // Create content wrapper with max-width
    const contentWrapper = document.createElement('div');
    contentWrapper.style.cssText = `
        max-width: 800px;
        margin: 0 auto;
        padding-bottom: 50px;
    `;
    
    // Header
    const header = document.createElement('div');
    header.style.cssText = `
        text-align: center;
        color: #00ff88;
        font-size: 24px;
        font-weight: bold;
        margin-bottom: 30px;
        text-shadow: 0 0 10px #00ff88;
        position: sticky;
        top: 0;
        background: rgba(0, 0, 0, 0.9);
        padding: 15px 0;
        z-index: 2001;
    `;
    header.innerHTML = '📚 COMPLETE STORY TIMELINE 📚';
    
    // Close button
    const closeButton = document.createElement('button');
    closeButton.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ff4444;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 5px;
        cursor: pointer;
        font-weight: bold;
        z-index: 2002;
        box-shadow: 0 2px 10px rgba(255, 68, 68, 0.3);
    `;
    closeButton.innerHTML = '✕ CLOSE';
    closeButton.onclick = closeFullTimeline;
    
    // Timeline events container
    const eventsContainer = document.createElement('div');
    eventsContainer.style.cssText = `
        margin-top: 20px;
    `;
    
    // Add timeline events
    fullTimelineEvents.forEach(eventData => {
        const isImportant = eventData.type === 'important';
        const eventElement = document.createElement('div');
        eventElement.className = `timeline-event ${isImportant ? 'important' : ''}`;
        eventElement.style.cssText = `
            margin: 15px 0;
            padding: 15px;
            border-radius: 8px;
            background: ${isImportant ? 'rgba(255, 215, 0, 0.1)' : 'rgba(255, 255, 255, 0.05)'};
            border-left: 4px solid ${isImportant ? '#ffd700' : '#00ff88'};
            animation: fadeIn 0.3s ease-out;
            transition: all 0.3s ease;
        `;
        
        eventElement.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <strong style="color: ${isImportant ? '#ffd700' : '#00ff88'}; font-size: 16px;">Day ${eventData.day}:</strong>
                <span style="color: #888; font-size: 10px; background: rgba(0,0,0,0.5); padding: 2px 6px; border-radius: 3px;">
                    ${isImportant ? '⭐ MAJOR EVENT' : '📝 Story Event'}
                </span>
            </div>
            <div style="color: #ffffff; margin: 8px 0; font-size: 14px; line-height: 1.4;">${eventData.event}</div>
            <div style="font-size: 11px; color: #aaa; font-style: italic; margin-top: 5px;">${eventData.detail}</div>
        `;
        
        // Add hover effect
        eventElement.addEventListener('mouseenter', function() {
            this.style.background = isImportant ? 'rgba(255, 215, 0, 0.15)' : 'rgba(255, 255, 255, 0.08)';
            this.style.transform = 'translateX(5px)';
        });
        
        eventElement.addEventListener('mouseleave', function() {
            this.style.background = isImportant ? 'rgba(255, 215, 0, 0.1)' : 'rgba(255, 255, 255, 0.05)';
            this.style.transform = 'translateX(0)';
        });
        
        eventsContainer.appendChild(eventElement);
    });
    
    // Statistics section
    const statsSection = document.createElement('div');
    statsSection.style.cssText = `
        text-align: center;
        margin-top: 40px;
        padding: 20px;
        background: rgba(0, 255, 136, 0.1);
        border-radius: 10px;
        border: 1px solid rgba(0, 255, 136, 0.3);
    `;
    
    statsSection.innerHTML = `
        <div style="color: #00ff88; font-weight: bold; font-size: 18px; margin-bottom: 15px;">📊 TIMELINE STATISTICS</div>
        <div style="color: #ccc; line-height: 1.6;">
            <div style="margin: 5px 0;"><strong>Total Days:</strong> ${fullTimelineEvents.length}</div>
            <div style="margin: 5px 0;"><strong>Major Events:</strong> ${fullTimelineEvents.filter(e => e.type === 'important').length}</div>
            <div style="margin: 5px 0;"><strong>Story Events:</strong> ${fullTimelineEvents.filter(e => e.type === 'normal').length}</div>
            <div style="margin: 10px 0; color: #ffd700;"><strong>Current Status:</strong> Prince-level Goetia by Marriage</div>
        </div>
    `;
    
    // Assemble everything
    contentWrapper.appendChild(eventsContainer);
    contentWrapper.appendChild(statsSection);
    scrollContainer.appendChild(contentWrapper);
    modalOverlay.appendChild(header);
    modalOverlay.appendChild(scrollContainer);
    modalOverlay.appendChild(closeButton);
    
    // Add to document
    document.body.appendChild(modalOverlay);
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
}

function closeFullTimeline() {
    const modal = document.getElementById('full-timeline-modal');
    if (modal) {
        modal.remove();
        // Restore body scroll
        document.body.style.overflow = '';
    }
}

// ==================== NOTIFICATION SYSTEM ====================

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed; top: 20px; right: 20px; 
        background: rgba(0, 255, 136, 0.9); color: black; 
        padding: 15px; border-radius: 8px; z-index: 1001;
        font-weight: bold; max-width: 300px;
        animation: slideIn 0.5s ease-out;
    `;
    
    notification.innerHTML = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ==================== GACHA SYSTEM ====================

const gachaSkills = {
    E: [
        // Basic Combat Skills
        {name: "Basic Healing", desc: "Heals minor wounds and scratches", color: "#888888"},
        {name: "Slash Strike", desc: "Simple sword attack with 15% crit chance", color: "#888888"},
        {name: "Magic Missile", desc: "Launches 3 weak homing projectiles", color: "#888888"},
        {name: "Shield Block", desc: "Reduces incoming damage by 25%", color: "#888888"},
        
        // Utility Skills
        {name: "Night Vision", desc: "See clearly in complete darkness", color: "#888888"},
        {name: "Enhanced Speed", desc: "Move 20% faster for 30 seconds", color: "#888888"},
        {name: "Detect Traps", desc: "Sense hidden traps within 10 meters", color: "#888888"},
        {name: "Basic Lockpicking", desc: "Open simple locks and chests", color: "#888888"},
        
        // Magic Skills
        {name: "Light Orb", desc: "Creates floating light source for 1 hour", color: "#888888"},
        {name: "Minor Telepathy", desc: "Read surface thoughts of weak minds", color: "#888888"},
        {name: "Mend Item", desc: "Repair minor damage to equipment", color: "#888888"},
        {name: "Animal Speech", desc: "Communicate with small animals", color: "#888888"}
    ],
    
    D: [
        // Elemental Skills
        {name: "Elemental Resistance", desc: "Reduce fire/ice/lightning damage by 50%", color: "#4CAF50"},
        {name: "Frost Bolt", desc: "Ice projectile that slows enemies", color: "#4CAF50"},
        {name: "Lightning Spark", desc: "Quick electric attack with chain effect", color: "#4CAF50"},
        {name: "Earth Spike", desc: "Sharp rock emerges from ground", color: "#4CAF50"},
        
        // Movement & Utility
        {name: "Flight Enhancement", desc: "Improved aerial maneuverability and speed", color: "#4CAF50"},
        {name: "Wall Walking", desc: "Walk on walls and ceilings for 5 minutes", color: "#4CAF50"},
        {name: "Invisibility Cloak", desc: "Turn invisible for 30 seconds", color: "#4CAF50"},
        {name: "Demon Tongue", desc: "Speak and understand all demonic languages", color: "#4CAF50"},
        
        // Support Skills
        {name: "Aura Reading", desc: "See emotional states and intentions", color: "#4CAF50"},
        {name: "Blessing of Strength", desc: "Increase physical power by 40%", color: "#4CAF50"},
        {name: "Poison Immunity", desc: "Complete immunity to toxins and poisons", color: "#4CAF50"},
        {name: "Beast Taming", desc: "Tame and command wild creatures", color: "#4CAF50"}
    ],
    
    C: [
        // Combat Magic
        {name: "Fireball", desc: "Explosive fire projectile with area damage", color: "#2196F3"},
        {name: "Ice Prison", desc: "Trap enemies in solid ice for 10 seconds", color: "#2196F3"},
        {name: "Thunder Strike", desc: "Devastating lightning attack from above", color: "#2196F3"},
        {name: "Meteor Strike", desc: "Summon small meteor with huge impact", color: "#2196F3"},
        
        // Tactical Skills
        {name: "Shadow Step", desc: "Teleport through shadows up to 50 meters", color: "#2196F3"},
        {name: "Battle Rage", desc: "Double damage but take 50% more damage", color: "#2196F3"},
        {name: "Mind Shield", desc: "Complete immunity to mental attacks", color: "#2196F3"},
        {name: "Weapon Materialization", desc: "Create any weapon from pure energy", color: "#2196F3"},
        
        // Advanced Magic
        {name: "Healing Circle", desc: "Heal all allies within 20 meter radius", color: "#2196F3"},
        {name: "Dispel Magic", desc: "Remove all magical effects in area", color: "#2196F3"},
        {name: "Summon Familiar", desc: "Call forth a loyal magical companion", color: "#2196F3"},
        {name: "Elemental Avatar", desc: "Transform into living elemental for 5 minutes", color: "#2196F3"}
    ],
    
    B: [
        // Time & Space Magic
        {name: "Time Dilation", desc: "Slow time around enemies by 75%", color: "#9C27B0"},
        {name: "Spatial Rift", desc: "Create portals for instant travel", color: "#9C27B0"},
        {name: "Dimensional Pocket", desc: "Store unlimited items in personal dimension", color: "#9C27B0"},
        {name: "Temporal Rewind", desc: "Reverse time by 10 seconds once per day", color: "#9C27B0"},
        
        // Soul & Mind Powers
        {name: "Soul Sight", desc: "See true nature and past of any being", color: "#9C27B0"},
        {name: "Mind Control", desc: "Dominate will of creatures for 1 hour", color: "#9C27B0"},
        {name: "Energy Drain", desc: "Absorb life force and magical power", color: "#9C27B0"},
        {name: "Astral Projection", desc: "Separate soul from body to scout", color: "#9C27B0"},
        
        // Legendary Combat
        {name: "Dragon's Breath", desc: "Exhale devastating elemental energy", color: "#9C27B0"},
        {name: "Perfect Counter", desc: "Reflect any attack back at 200% power", color: "#9C27B0"},
        {name: "Void Strike", desc: "Attack ignores all defenses and armor", color: "#9C27B0"},
        {name: "Berserker Mode", desc: "Become unstoppable for 3 minutes", color: "#9C27B0"}
    ],
    
    A: [
        // Reality Manipulation
        {name: "Reality Anchor", desc: "Prevent reality alterations in 1km radius", color: "#FF9800"},
        {name: "Probability Manipulation", desc: "Alter chance of any event up to 90%", color: "#FF9800"},
        {name: "Matter Transmutation", desc: "Transform any material into another", color: "#FF9800"},
        {name: "Law of Physics Override", desc: "Ignore physics for 10 minutes", color: "#FF9800"},
        
        // Ultimate Powers
        {name: "Death Immunity", desc: "Cannot be killed by any conventional means", color: "#FF9800"},
        {name: "Omnipresence", desc: "Exist in multiple locations simultaneously", color: "#FF9800"},
        {name: "Concept Erasure", desc: "Remove abstract concepts from existence", color: "#FF9800"},
        {name: "Divine Judgment", desc: "Judge souls and determine their fate", color: "#FF9800"},
        
        // Cosmic Magic
        {name: "Star Forge", desc: "Create and destroy stellar objects", color: "#FF9800"},
        {name: "Universal Language", desc: "Understand and speak any form of communication", color: "#FF9800"},
        {name: "Planar Control", desc: "Rule over entire dimensional planes", color: "#FF9800"},
        {name: "Fate Weaving", desc: "Rewrite the destiny of any being", color: "#FF9800"}
    ],
    
    S: [
        // Godlike Powers
        {name: "Omniscience", desc: "Know everything within Hell realm and beyond", color: "#FF5722"},
        {name: "Reality Rewrite", desc: "Alter fundamental laws of existence at will", color: "#FF5722"},
        {name: "Absolute Command", desc: "Any spoken order becomes unbreakable reality", color: "#FF5722"},
        {name: "Creator's Touch", desc: "Create life, universes, and dimensions at will", color: "#FF5722"},
        
        // Transcendent Abilities
        {name: "Conceptual Dominion", desc: "Control abstract concepts like 'existence' itself", color: "#FF5722"},
        {name: "Infinite Recursion", desc: "Create endless versions of yourself across timelines", color: "#FF5722"},
        {name: "Narrative Control", desc: "Rewrite the story of reality itself", color: "#FF5722"},
        {name: "Alpha Override", desc: "Override any power, including other S-rank abilities", color: "#FF5722"},
        
        // Ultimate Transcendence
        {name: "Beyond Infinity", desc: "Transcend mathematical limitations of power", color: "#FF5722"},
        {name: "Source Code Access", desc: "Modify the base programming of reality", color: "#FF5722"},
        {name: "Eternal Recursion", desc: "Exist outside the concept of time and causality", color: "#FF5722"},
        {name: "The Final Word", desc: "Have ultimate authority over all existence", color: "#FF5722"}
    ]
};

let currentBalance = 192772380010340;
let ownedSkills = []; // Array to store collected skills

function showSkillNotification(skillName, rank) {
    const notification = document.getElementById('skill-notification');
    const skillNameEl = document.getElementById('notification-skill-name');
    
    skillNameEl.textContent = `${skillName} (${rank}-Rank)`;
    notification.style.display = 'block';
    
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

function gachaPull(rank) {
    const costs = {E: 1000000, D: 10000000, C: 100000000, B: 1000000000, A: 10000000000, S: 100000000000};
    const cost = costs[rank];
    
    if (currentBalance < cost) {
        document.getElementById('gacha-result').innerHTML = 
            '<div style="color: #ff4444; font-size: 18px; text-align: center; padding: 20px;">Insufficient funds!<br>Need more Hell Currency!</div>';
        return;
    }
    
    currentBalance -= cost;
    document.querySelector('.currency-amount').textContent = `$H ${currentBalance.toLocaleString()}`;
    
    // Update balance di gacha section juga
    const gachaBalance = document.querySelector('#gacha div[style*="color: #ffd700"]');
    
    if (gachaBalance) {
        gachaBalance.textContent = `Current Balance: $H ${currentBalance.toLocaleString()}`;
    }
    
    const skills = gachaSkills[rank];
    const selectedSkill = skills[Math.floor(Math.random() * skills.length)];
    
    // Add to owned skills (prevent duplicates)
    const existingSkill = ownedSkills.find(skill => skill.name === selectedSkill.name);
    if (!existingSkill) {
        ownedSkills.push({...selectedSkill, rank: rank, acquiredDate: new Date()});
    
        // Update skills display in real-time
        addSkillToDisplay(selectedSkill, rank);

        // Call notification
        showSkillNotification(selectedSkill.name, rank);
    }
    
    // Enhanced result display with animation
    document.getElementById('gacha-result').innerHTML = `
        <div class="gacha-result" style="animation: gachaReveal 0.8s ease-out;">
            <div style="color: ${selectedSkill.color}; font-size: 24px; font-weight: bold; margin-bottom: 15px; text-shadow: 0 0 10px ${selectedSkill.color};">
                ⭐ ${rank}-RANK SKILL ACQUIRED! ⭐
            </div>
            <div style="color: #ffffff; font-size: 20px; margin-bottom: 8px; font-weight: bold;">
                ${selectedSkill.name}
            </div>
            <div style="color: #cccccc; font-size: 14px; line-height: 1.4; margin-bottom: 15px;">
                ${selectedSkill.desc}
            </div>
            <div style="color: #ffd700; margin-top: 15px; font-weight: bold;">
                Cost: $H ${cost.toLocaleString()}
            </div>
            ${existingSkill ? '<div style="color: #ff9800; margin-top: 10px; font-size: 12px;">⚠️ Duplicate skill - No new power gained</div>' : '<div style="color: #00ff00; margin-top: 10px; font-size: 12px;">✅ New skill added to collection!</div>'}
            <div style="color: #888; margin-top: 10px; font-size: 12px;">
                Total skills owned: ${ownedSkills.length}
            </div>
        </div>
    `;
}

function addSkillToDisplay(skill, rank) {
    const skillsGrid = document.querySelector('#skills .skills-grid');
    
    // Create new skill box element
    const skillBox = document.createElement('div');
    skillBox.className = 'skill-box new-skill';
    skillBox.style.border = `2px solid ${skill.color}`;
    skillBox.style.animation = 'newSkillAppear 1s ease-out';
    
    skillBox.innerHTML = `
        <div class="skill-name" style="color: ${skill.color};">${skill.name} [${rank}-RANK]</div>
        <div class="skill-level">Level: MAX (New!)</div>
        <div class="skill-desc">${skill.desc}</div>
        <div class="skill-acquired" style="color: #ffd700; font-size: 10px; margin-top: 5px;">
            ⭐ Acquired from Gacha System
        </div>
    `;
    
    // Insert at the beginning of skills grid
    skillsGrid.insertBefore(skillBox, skillsGrid.firstChild);
    
    // Remove "new" styling after animation
    setTimeout(() => {
        skillBox.classList.remove('new-skill');
        skillBox.style.animation = '';
    }, 1000);
}

function showOwnedSkills() {
    if (ownedSkills.length === 0) {
        alert("No skills acquired yet! Try pulling from the gacha!");
        return;
    }
    
    let skillsList = "🎒 YOUR SKILL COLLECTION 🎒\n\n";
    const skillsByRank = {};
    
    // Group skills by rank
    ownedSkills.forEach(skill => {
        if (!skillsByRank[skill.rank]) skillsByRank[skill.rank] = [];
        skillsByRank[skill.rank].push(skill);
    });
    
    // Display skills by rank (S to E)
    ['S', 'A', 'B', 'C', 'D', 'E'].forEach(rank => {
        if (skillsByRank[rank]) {
            skillsList += `${rank}-RANK SKILLS (${skillsByRank[rank].length}):\n`;
            skillsByRank[rank].forEach(skill => {
                skillsList += `• ${skill.name}: ${skill.desc}\n`;
            });
            skillsList += "\n";
        }
    });
    
    alert(skillsList);
}

function multiPull(rank, amount = 10) {
    const costs = {E: 1000000, D: 10000000, C: 100000000, B: 1000000000, A: 10000000000, S: 100000000000};
    const totalCost = costs[rank] * amount;
    
    if (currentBalance < totalCost) {
        document.getElementById('gacha-result').innerHTML = 
            '<div style="color: #ff4444;">Insufficient funds for multi-pull!</div>';
        return;
    }
    
    currentBalance -= totalCost;
    document.querySelector('.currency-amount').textContent = `$H ${currentBalance.toLocaleString()}`;
    
    // Update balance di gacha section juga
    const gachaBalance = document.querySelector('#gacha .currency-amount, #gacha div[style*="color: #ffd700"]');
    if (gachaBalance) {
        gachaBalance.textContent = `Current Balance: $H ${currentBalance.toLocaleString()}`;
    }
    
    const results = [];
    const skills = gachaSkills[rank];
    
    for (let i = 0; i < amount; i++) {
        const selectedSkill = skills[Math.floor(Math.random() * skills.length)];
        results.push(selectedSkill);
        
        // Add to owned skills
        const existingSkill = ownedSkills.find(skill => skill.name === selectedSkill.name);
        if (!existingSkill) {
            ownedSkills.push({...selectedSkill, rank: rank, acquiredDate: new Date()});
        
            // Update skills display in real-time  
            addSkillToDisplay(selectedSkill, rank);
        }
    }
    
    let resultHTML = `<div style="color: #ffd700; font-size: 20px; margin-bottom: 15px;">
        🎉 ${amount}x ${rank}-RANK MULTI-PULL RESULTS! 🎉
    </div>`;
    
    results.forEach((skill, index) => {
        resultHTML += `
            <div style="margin: 8px 0; padding: 8px; border-left: 3px solid ${skill.color}; background: rgba(255,255,255,0.1);">
                <span style="color: ${skill.color}; font-weight: bold;">${index + 1}. ${skill.name}</span>
                <div style="color: #ccc; font-size: 12px;">${skill.desc}</div>
            </div>
        `;
    });
    
    resultHTML += `
        <div style="color: #ffd700; margin-top: 15px; font-weight: bold;">
            Total Cost: $H ${totalCost.toLocaleString()}
        </div>
        <div style="color: #888; margin-top: 10px; font-size: 12px;">
            Total skills owned: ${ownedSkills.length}
        </div>
    `;
    
    document.getElementById('gacha-result').innerHTML = resultHTML;
}

// ==================== CSS ANIMATIONS & STYLING ====================

// Add CSS animations for various effects
const style = document.createElement('style');
style.textContent = `
    @keyframes gachaReveal {
        0% { opacity: 0; transform: scale(0.5) rotateY(180deg); }
        50% { opacity: 0.7; transform: scale(1.1) rotateY(90deg); }
        100% { opacity: 1; transform: scale(1) rotateY(0deg); }
    }
    
    @keyframes slideIn {
        0% { transform: translateX(100%); opacity: 0; }
        100% { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes fadeIn {
        0% { opacity: 0; transform: translateY(20px); }
        100% { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes newSkillAppear {
        0% { 
            opacity: 0; 
            transform: scale(0.8) rotateX(-90deg);
            filter: brightness(2) blur(5px);
        }
        50% { 
            opacity: 0.8; 
            transform: scale(1.1) rotateX(0deg);
            filter: brightness(1.5) blur(2px);
        }
        100% { 
            opacity: 1; 
            transform: scale(1) rotateX(0deg);
            filter: brightness(1) blur(0px);
        }
    }
    
    .new-skill {
        box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
        background: linear-gradient(45deg, rgba(255,215,0,0.1), rgba(255,255,255,0.05));
    }
    
    .timeline-event.important {
        border-left: 4px solid #ffd700;
        background: linear-gradient(90deg, rgba(255,215,0,0.1), transparent);
        box-shadow: 0 2px 5px rgba(255,215,0,0.2);
    }
    
    .timeline-event:hover {
        background: rgba(255,255,255,0.05);
        transform: translateX(5px);
        transition: all 0.3s ease;
    }
    
    .mission-completed {
        background: linear-gradient(90deg, rgba(0,255,0,0.2), transparent);
        border-left: 4px solid #00ff00;
    }
    
    .relationship-heart.filled {
        color: #ff4757;
        text-shadow: 0 0 5px #ff4757;
        transform: scale(1.1);
        transition: all 0.3s ease;
    }
    
    .gacha-result {
        border: 2px solid rgba(0,255,136,0.5);
        border-radius: 15px;
        padding: 20px;
        background: linear-gradient(135deg, rgba(0,255,136,0.1), rgba(0,100,200,0.1));
        box-shadow: 0 5px 15px rgba(0,255,136,0.2);
    }
`;
document.head.appendChild(style);

// ==================== UTILITY FUNCTIONS ====================

// Function to format numbers with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Function to generate random ID for dynamic elements
function generateRandomId() {
    return 'id_' + Math.random().toString(36).substr(2, 9);
}

// Function to get current time formatted
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
        hour12: false, 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

// Function to save game state (if needed for future features)
function saveGameState() {
    const gameState = {
        relationships: relationships,
        currentBalance: currentBalance,
        ownedSkills: ownedSkills,
        timestamp: new Date().toISOString()
    };
    
    // For now, just log it (could be extended to localStorage if allowed)
    console.log('Game State:', gameState);
    showNotification('Game state saved! 💾');
}

// Function to reset certain systems (for testing or new game)
function resetGameData() {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone!')) {
        relationships = {
            vassago: 6,
            stolas: 3,
            andrealphus: 1,
            asmodeus: 4
        };
        currentBalance = 192772380010340;
        ownedSkills = [];
        
        // Update UI
        Object.keys(relationships).forEach(character => updateHearts(character));
        document.querySelector('.currency-amount').textContent = `$H ${currentBalance.toLocaleString()}`;
        
        showNotification('Game data reset successfully! 🔄');
    }
}

// ==================== EVENT LISTENERS & INITIALIZATION ====================

// Initialize hearts when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Update all relationship hearts
    Object.keys(relationships).forEach(character => {
        updateHearts(character);
    });
    
    // Set initial random event
    generateRandomEvent();
    
    // Add periodic random events (every 30 seconds)
    setInterval(() => {
        if (Math.random() < 0.3) { // 30% chance
            generateRandomEvent();
        }
    }, 30000);
    
    // Add periodic crisis events (every 2 minutes)
    setInterval(() => {
        if (Math.random() < 0.1) { // 10% chance
            generateCrisis();
        }
    }, 120000);
    
    console.log('Ash System Interface fully loaded! 🚀');
});

// ==================== ADVANCED FEATURES ====================

// Function to simulate business empire growth
function simulateBusinessGrowth() {
    const growthAmount = Math.floor(Math.random() * 50000000) + 10000000; // 10M-60M
    currentBalance += growthAmount;
    document.querySelector('.currency-amount').textContent = `$H ${currentBalance.toLocaleString()}`;
    
    showNotification(`Business empire generated: +$H ${growthAmount.toLocaleString()} 📈`);
}

// Function to handle random skill discoveries (outside gacha)
function discoverRandomSkill() {
    const allRanks = ['E', 'D', 'C', 'B', 'A'];
    const weights = [40, 30, 20, 8, 2]; // Weighted probability
    
    let randomNum = Math.random() * 100;
    let selectedRank = 'E';
    
    for (let i = 0; i < weights.length; i++) {
        if (randomNum < weights[i]) {
            selectedRank = allRanks[i];
            break;
        }
        randomNum -= weights[i];
    }
    
    const skills = gachaSkills[selectedRank];
    const discoveredSkill = skills[Math.floor(Math.random() * skills.length)];
    
    // Check if already owned
    const existingSkill = ownedSkills.find(skill => skill.name === discoveredSkill.name);
    if (!existingSkill) {
        ownedSkills.push({...discoveredSkill, rank: selectedRank, acquiredDate: new Date()});
        addSkillToDisplay(discoveredSkill, selectedRank);
        showNotification(`🌟 Discovered ${discoveredSkill.name} through adventure! (${selectedRank}-Rank)`);
    }
}

// ==================== KEYBOARD SHORTCUTS ====================

document.addEventListener('keydown', function(event) {
    // Ctrl + S = Save game state
    if (event.ctrlKey && event.key === 's') {
        event.preventDefault();
        saveGameState();
    }
    
    // Ctrl + R = Generate random event
    if (event.ctrlKey && event.key === 'r') {
        event.preventDefault();
        generateRandomEvent();
    }
    
    // Ctrl + G = Business growth simulation
    if (event.ctrlKey && event.key === 'g') {
        event.preventDefault();
        simulateBusinessGrowth();
    }
    
    // Ctrl + D = Discover random skill
    if (event.ctrlKey && event.key === 'd') {
        event.preventDefault();
        discoverRandomSkill();
    }
});

// ==================== DEBUG & CONSOLE COMMANDS ====================

// Make certain functions available globally for console debugging
window.debugAsh = {
    addMoney: (amount) => {
        currentBalance += amount;
        document.querySelector('.currency-amount').textContent = `$H ${currentBalance.toLocaleString()}`;
        showNotification(`Added $H ${amount.toLocaleString()} to balance! 💰`);
    },
    
    setRelationship: (character, level) => {
        if (relationships.hasOwnProperty(character)) {
            relationships[character] = Math.max(0, Math.min(10, level));
            updateHearts(character);
            showNotification(`${character} relationship set to ${level}/10 💕`);
        }
    },
    
    unlockAllSkills: () => {
        Object.keys(gachaSkills).forEach(rank => {
            gachaSkills[rank].forEach(skill => {
                const existingSkill = ownedSkills.find(s => s.name === skill.name);
                if (!existingSkill) {
                    ownedSkills.push({...skill, rank: rank, acquiredDate: new Date()});
                    addSkillToDisplay(skill, rank);
                }
            });
        });
        showNotification(`All skills unlocked! Total: ${ownedSkills.length} skills 🎉`);
    },
    
    showStats: () => {
        console.log('=== ASH SYSTEM STATS ===');
        console.log(`Balance: $H ${currentBalance.toLocaleString()}`);
        console.log(`Skills Owned: ${ownedSkills.length}`);
        console.log(`Relationships:`, relationships);
        console.log('========================');
    }
};

console.log('🎮 Debug commands available in window.debugAsh');
console.log('Usage: debugAsh.addMoney(1000000), debugAsh.setRelationship("vassago", 10), etc.');

// ==================== ENHANCED MISSION SYSTEM ====================

// Mission database with various categories
const missionDatabase = {
    mainQuests: [
        {
            title: '🔥 Defeat Andrealphus Conspiracy',
            description: 'Expose and stop Andrealphus plotting against your engagement',
            difficulty: 'LEGENDARY',
            reward: '+$H 500,000,000, Political Immunity',
            color: '#ff4444'
        },
        {
            title: '👑 Become Hell\'s Economic Emperor',
            description: 'Control 80% of Hell\'s total GDP through strategic acquisitions',
            difficulty: 'GODLIKE',
            reward: '+$H 1,000,000,000, Economic Dominion Title',
            color: '#ffd700'
        },
        {
            title: '⚔️ Survive Hell Civil War',
            description: 'Navigate political crisis and emerge victorious',
            difficulty: 'LEGENDARY',
            reward: '+Military Command Authority, War Hero Status',
            color: '#ff1744'
        },
        {
            title: '🌌 Open Earth-Hell Portal',
            description: 'Establish permanent dimensional gateway for trade',
            difficulty: 'MYTHIC',
            reward: '+Dimensional Magic Mastery, Portal Control',
            color: '#9c27b0'
        }
    ],
    
    sideQuests: [
        {
            title: '💰 Acquire Mammon\'s Casino Chain',
            description: 'Buy out all gambling establishments in Pride Ring',
            difficulty: 'HARD',
            reward: '+$H 200,000,000, Gambling Empire',
            color: '#ff9800'
        },
        {
            title: '🚗 Win Hell Grand Prix',
            description: 'Dominate the ultimate Hell racing championship',
            difficulty: 'HARD',
            reward: '+Racing Legend Title, Custom Trophy',
            color: '#2196f3'
        },
        {
            title: '📺 Launch Hell Media Network',
            description: 'Create Hell\'s first multimedia entertainment empire',
            difficulty: 'MEDIUM',
            reward: '+$H 150,000,000, Media Influence',
            color: '#00bcd4'
        },
        {
            title: '🏭 Build Industrial Complex',
            description: 'Establish manufacturing hub in Greed Ring',
            difficulty: 'MEDIUM',
            reward: '+$H 300,000,000, Industrial Control',
            color: '#795548'
        },
        {
            title: '🎭 Host Royal Masquerade',
            description: 'Organize the most lavish party in Hell\'s history',
            difficulty: 'EASY',
            reward: '+Social Status, Noble Connections',
            color: '#e91e63'
        },
        {
            title: '🔮 Master Ancient Grimoire',
            description: 'Learn forbidden spells from pre-Hell era',
            difficulty: 'HARD',
            reward: '+Ancient Magic Skills, Mystic Knowledge',
            color: '#673ab7'
        }
    ],
    
    romanceQuests: [
        {
            title: '💍 Plan Perfect Proposal',
            description: 'Create unforgettable romantic moment with Vassago',
            difficulty: 'MEDIUM',
            reward: '+Max Relationship Points, Engagement Ring',
            color: '#ff69b4'
        },
        {
            title: '🌹 Romantic Hell Getaway',
            description: 'Plan intimate vacation to Hell\'s most scenic locations',
            difficulty: 'EASY',
            reward: '+Relationship Points, Romantic Memories',
            color: '#ff1493'
        },
        {
            title: '💐 Meet Vassago\'s Family',
            description: 'Win approval from Vassago\'s noble demon relatives',
            difficulty: 'HARD',
            reward: '+Family Acceptance, Political Connections',
            color: '#ff6347'
        },
        {
            title: '🎵 Compose Love Song',
            description: 'Write and perform romantic ballad for Vassago',
            difficulty: 'MEDIUM',
            reward: '+Artistic Skill, Romantic Points',
            color: '#ff1493'
        }
    ],
    
    businessQuests: [
        {
            title: '📊 Stock Market Manipulation',
            description: 'Control Hell Stock Exchange for maximum profit',
            difficulty: 'HARD',
            reward: '+$H 750,000,000, Market Control',
            color: '#4caf50'
        },
        {
            title: '🏦 Establish Hell Bank',
            description: 'Create Hell\'s first comprehensive banking system',
            difficulty: 'LEGENDARY',
            reward: '+$H 2,000,000,000, Financial Monopoly',
            color: '#607d8b'
        },
        {
            title: '⚡ Hell Energy Corporation',
            description: 'Monopolize all energy production in Hell',
            difficulty: 'HARD',
            reward: '+$H 1,200,000,000, Energy Control',
            color: '#ff5722'
        },
        {
            title: '🛍️ Retail Empire Expansion',
            description: 'Open luxury shopping districts across Hell',
            difficulty: 'MEDIUM',
            reward: '+$H 400,000,000, Retail Dominance',
            color: '#9c27b0'
        }
    ],
    
    skillQuests: [
        {
            title: '🔮 Master Time Magic',
            description: 'Perfect control over temporal manipulation abilities',
            difficulty: 'LEGENDARY',
            reward: '+Advanced Time Skills, Temporal Immunity',
            color: '#00bcd4'
        },
        {
            title: '👤 Learn Soul Reading',
            description: 'Develop ability to see true nature of any being',
            difficulty: 'HARD',
            reward: '+Soul Sight Ability, Truth Detection',
            color: '#3f51b5'
        },
        {
            title: '⚡ Lightning Mastery',
            description: 'Become Hell\'s greatest lightning magic user',
            difficulty: 'MEDIUM',
            reward: '+Lightning Magic Mastery, Storm Control',
            color: '#ffeb3b'
        },
        {
            title: '🌀 Dimensional Walking',
            description: 'Learn to travel between different Hell dimensions',
            difficulty: 'LEGENDARY',
            reward: '+Dimensional Travel, Plane Shift',
            color: '#9c27b0'
        }
    ]
};

// Counter untuk mission ID yang unik
let missionCounter = 4; // Mulai dari 4 karena sudah ada mission-1, mission-2, mission-3

function addNewMission() {
    const missionContainer = document.querySelector('.feature-container .grid');
    
    // Cek apakah sudah ada 6 misi aktif (maksimum)
    const activeMissions = missionContainer.querySelectorAll('.stat-box:not(.mission-completed)').length;
    if (activeMissions >= 6) {
        showNotification('❌ Maximum 6 active missions allowed! Complete some first.');
        return;
    }
    
    // Random pilih kategori misi
    const categories = Object.keys(missionDatabase);
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const categoryMissions = missionDatabase[randomCategory];
    
    // Random pilih misi dari kategori tersebut
    const randomMission = categoryMissions[Math.floor(Math.random() * categoryMissions.length)];
    
    // Generate progress awal (0-30%)
    const initialProgress = Math.floor(Math.random() * 31);
    
    // Generate mission ID baru
    missionCounter++;
    const newMissionId = `mission-${missionCounter}`;
    
    // Create mission element
    const missionElement = document.createElement('div');
    missionElement.className = 'stat-box mission-new';
    missionElement.id = newMissionId;
    missionElement.style.border = `2px solid ${randomMission.color}`;
    missionElement.style.animation = 'missionAppear 0.8s ease-out';
    
    // Determine difficulty styling
    const difficultyStyles = {
        'EASY': { bg: 'rgba(76, 175, 80, 0.2)', shadow: '0 0 15px rgba(76, 175, 80, 0.3)' },
        'MEDIUM': { bg: 'rgba(255, 152, 0, 0.2)', shadow: '0 0 15px rgba(255, 152, 0, 0.3)' },
        'HARD': { bg: 'rgba(244, 67, 54, 0.2)', shadow: '0 0 15px rgba(244, 67, 54, 0.3)' },
        'LEGENDARY': { bg: 'rgba(156, 39, 176, 0.2)', shadow: '0 0 15px rgba(156, 39, 176, 0.3)' },
        'MYTHIC': { bg: 'rgba(255, 215, 0, 0.2)', shadow: '0 0 15px rgba(255, 215, 0, 0.3)' },
        'GODLIKE': { bg: 'rgba(255, 87, 34, 0.2)', shadow: '0 0 20px rgba(255, 87, 34, 0.5)' }
    };
    
    const diffStyle = difficultyStyles[randomMission.difficulty] || difficultyStyles['MEDIUM'];
    missionElement.style.background = diffStyle.bg;
    missionElement.style.boxShadow = diffStyle.shadow;
    
    missionElement.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
            <strong style="color: ${randomMission.color}; font-size: 14px;">${randomMission.title}</strong>
            <span style="color: #888; font-size: 10px; background: rgba(0,0,0,0.5); padding: 2px 6px; border-radius: 3px;">
                ${randomMission.difficulty}
            </span>
        </div>
        <div class="progress-bar" style="margin: 10px 0;">
            <div class="progress-fill" style="width: ${initialProgress}%; background: linear-gradient(90deg, ${randomMission.color}, #ffd700);" id="${newMissionId}-progress">
                ${initialProgress}%
            </div>
        </div>
        <div style="font-size: 12px; color: #cccccc; margin: 8px 0; line-height: 1.3;">
            ${randomMission.description}
        </div>
        <div style="font-size: 11px; color: #ffd700; margin: 8px 0; font-weight: bold;">
            💰 Reward: ${randomMission.reward}
        </div>
        <div style="text-align: center; margin-top: 10px;">
            <button class="btn" style="background: #4CAF50; font-size: 11px;" onclick="updateMission('${newMissionId}', ${getProgressIncrement(randomMission.difficulty)})">
                Progress +${getProgressIncrement(randomMission.difficulty)}%
            </button>
            <button class="btn" style="background: #ffd700; color: black; font-size: 11px;" onclick="completeMission('${newMissionId}')">
                Complete
            </button>
            <button class="btn" style="background: #f44336; font-size: 11px;" onclick="abandonMission('${newMissionId}')">
                Abandon
            </button>
        </div>
    `;
    
    // Add to mission container
    missionContainer.appendChild(missionElement);
    
    // Remove animation class after animation completes
    setTimeout(() => {
        missionElement.classList.remove('mission-new');
        missionElement.style.animation = '';
    }, 800);
    
    // Show success notification
    const categoryNames = {
        mainQuests: 'Main Quest',
        sideQuests: 'Side Quest', 
        romanceQuests: 'Romance Quest',
        businessQuests: 'Business Quest',
        skillQuests: 'Skill Quest'
    };
    
    showNotification(`🎯 New ${categoryNames[randomCategory]} Generated: ${randomMission.title}`);
    
    // Scroll ke misi baru
    setTimeout(() => {
        missionElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
}

function getProgressIncrement(difficulty) {
    const progressValues = {
        'EASY': 20,
        'MEDIUM': 15, 
        'HARD': 10,
        'LEGENDARY': 8,
        'MYTHIC': 5,
        'GODLIKE': 3
    };
    return progressValues[difficulty] || 10;
}

function abandonMission(missionId) {
    if (confirm('Are you sure you want to abandon this mission? Progress will be lost!')) {
        const missionElement = document.getElementById(missionId);
        if (missionElement) {
            // Add abandon animation
            missionElement.style.animation = 'missionDisappear 0.5s ease-in forwards';
            
            setTimeout(() => {
                missionElement.remove();
                showNotification('❌ Mission abandoned!');
            }, 500);
        }
    }
}

// Enhanced completeMission function dengan reward yang lebih detail
function completeMissionEnhanced(missionId) {
    const missionEl = document.getElementById(missionId);
    if (!missionEl) return;
    
    missionEl.classList.remove('mission-active');
    missionEl.classList.add('mission-completed');
    
    const progressBar = document.getElementById(`${missionId}-progress`);
    progressBar.style.width = '100%';
    progressBar.textContent = '100%';
    
    // Extract mission title untuk reward spesifik
    const missionTitle = missionEl.querySelector('strong').textContent;
    
    // Generate dynamic rewards based on mission type
    let moneyReward = Math.floor(Math.random() * 100000000) + 50000000; // 50M-150M base
    let specialReward = 'Special Achievement Unlocked';
    
    // Adjust rewards based on difficulty
    const difficultyText = missionEl.querySelector('span').textContent;
    const multipliers = {
        'EASY': 1,
        'MEDIUM': 2,
        'HARD': 3,
        'LEGENDARY': 5,
        'MYTHIC': 8,
        'GODLIKE': 15
    };
    
    const multiplier = multipliers[difficultyText] || 1;
    moneyReward *= multiplier;
    
    // Add money to balance
    currentBalance += moneyReward;
    document.querySelector('.currency-amount').textContent = `$H ${currentBalance.toLocaleString()}`;
    
    // Update gacha balance too
    const gachaBalance = document.querySelector('#gacha .currency-amount, #gacha div[style*="color: #ffd700"]');
    if (gachaBalance) {
        gachaBalance.textContent = `Current Balance: $H ${currentBalance.toLocaleString()}`;
    }
    
    // Mission completion notification dengan reward detail
    showMissionCompleteNotification(missionTitle, moneyReward, specialReward, difficultyText);
    
    // Random chance untuk relationship bonus
    if (Math.random() < 0.3) {
        const characters = Object.keys(relationships);
        const randomChar = characters[Math.floor(Math.random() * characters.length)];
        relationshipEvent(randomChar, 1);
    }
    
    // Random chance untuk skill discovery
    if (Math.random() < 0.2) {
        setTimeout(() => {
            discoverRandomSkill();
        }, 2000);
    }
}

function showMissionCompleteNotification(title, moneyReward, specialReward, difficulty) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed; 
        top: 50%; 
        left: 50%; 
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, rgba(0, 255, 136, 0.95), rgba(0, 150, 255, 0.95)); 
        color: black; 
        padding: 30px; 
        border-radius: 15px; 
        z-index: 2000;
        font-weight: bold; 
        max-width: 400px;
        text-align: center;
        animation: missionCompleteAnim 0.8s ease-out;
        box-shadow: 0 10px 30px rgba(0, 255, 136, 0.5);
        border: 3px solid #ffd700;
    `;
    
    const difficultyColors = {
        'EASY': '#4CAF50',
        'MEDIUM': '#FF9800', 
        'HARD': '#F44336',
        'LEGENDARY': '#9C27B0',
        'MYTHIC': '#FFD700',
        'GODLIKE': '#FF5722'
    };
    
    notification.innerHTML = `
        <div style="font-size: 24px; margin-bottom: 15px;">🎉 MISSION COMPLETE! 🎉</div>
        <div style="font-size: 16px; margin-bottom: 10px; color: #333;">${title}</div>
        <div style="color: ${difficultyColors[difficulty]}; font-size: 14px; margin-bottom: 15px; font-weight: bold;">
            ${difficulty} DIFFICULTY
        </div>
        <div style="background: rgba(0,0,0,0.2); padding: 15px; border-radius: 8px; margin: 10px 0;">
            <div style="color: #ffd700; font-size: 18px; margin-bottom: 5px;">💰 +$H ${moneyReward.toLocaleString()}</div>
            <div style="color: #fff; font-size: 12px;">🏆 ${specialReward}</div>
        </div>
        <div style="font-size: 12px; color: #333; margin-top: 10px;">
            Auto-closing in 4 seconds...
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 4000);
}

// CSS animations untuk mission system
const missionStyles = document.createElement('style');
missionStyles.textContent = `
    @keyframes missionAppear {
        0% { 
            opacity: 0; 
            transform: scale(0.8) translateY(-30px) rotateX(-90deg); 
            filter: blur(5px);
        }
        50% { 
            opacity: 0.7; 
            transform: scale(1.05) translateY(-10px) rotateX(-30deg);
            filter: blur(2px);
        }
        100% { 
            opacity: 1; 
            transform: scale(1) translateY(0) rotateX(0deg); 
            filter: blur(0px);
        }
    }
    
    @keyframes missionDisappear {
        0% { 
            opacity: 1; 
            transform: scale(1) translateY(0); 
        }
        100% { 
            opacity: 0; 
            transform: scale(0.5) translateY(-50px); 
        }
    }
    
    @keyframes missionCompleteAnim {
        0% { 
            opacity: 0; 
            transform: translate(-50%, -50%) scale(0.5) rotate(-180deg); 
        }
        50% { 
            opacity: 0.8; 
            transform: translate(-50%, -50%) scale(1.1) rotate(-90deg); 
        }
        100% { 
            opacity: 1; 
            transform: translate(-50%, -50%) scale(1) rotate(0deg); 
        }
    }
    
    .mission-new {
        border-width: 3px !important;
        box-shadow: 0 0 25px rgba(255, 255, 255, 0.4) !important;
    }
`;

document.head.appendChild(missionStyles);

// Update existing completeMission function to use enhanced version
// (Replace the old completeMission calls with completeMissionEnhanced if desired)

console.log('🎯 Enhanced Mission System loaded successfully!');
console.log('Available mission categories:', Object.keys(missionDatabase));
console.log('Total missions in database:', Object.values(missionDatabase).reduce((sum, cat) => sum + cat.length, 0));

// ==================== END OF SCRIPT ====================
    