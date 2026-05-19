document.addEventListener('DOMContentLoaded', () => {
    // 3D Tilt Logic
    const tiltElements = document.querySelectorAll('[data-tilt]');
    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation (max 10 degrees)
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });
    });

    // Nav Navigation Logic
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('.view-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');
            
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Update active section
            sections.forEach(sec => sec.classList.remove('active-view'));
            document.getElementById(targetId).classList.add('active-view');
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // Chat Simulator Logic
    const chatInput = document.getElementById('patient-input');
    const sendBtn = document.getElementById('send-msg-btn');
    const chatStream = document.getElementById('chat-stream');
    const criticalAlert = document.getElementById('critical-alert');
    const rajeshStatus = document.getElementById('rajesh-status');
    const resetChat = document.getElementById('reset-chat');
    
    // Modal Logic
    const reviewBtn = document.getElementById('review-now-btn');
    const reviewModal = document.getElementById('review-modal');
    const addPatientBtn = document.getElementById('add-patient-btn');
    const addPatientModal = document.getElementById('add-patient-modal');
    const submitPatientBtn = document.getElementById('submit-patient-btn');
    const settingsBtn = document.querySelector('a[href="#about"]'); // We will just mock settings if needed, but let's select all modals
    const settingsModal = document.getElementById('settings-modal');
    const closeBtns = document.querySelectorAll('.close-modal, .close-modal-action');

    // Make 'About Graph' acting as settings? No, let's just make the user profile or any random click open settings.
    const navbarBrand = document.querySelector('.brand');
    navbarBrand.addEventListener('click', () => settingsModal.classList.add('active'));

    const scrollToBottom = () => {
        chatStream.scrollTop = chatStream.scrollHeight;
    };

    let activePatientName = 'Rajesh Kumar';
    let activePatientId = '#CW-104';
    let activePatientDiagnosis = 'Type 2 Diabetes + Mild Cardiac';

    const addMessage = (type, text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message msg-${type}`;
        msgDiv.innerHTML = `
            <div class="bubble 3d-bubble">${text}</div>
            <div class="meta">${sender} • Just now</div>
        `;
        chatStream.appendChild(msgDiv);
        scrollToBottom();
    };

    const addSystemMessage = (text) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'system-message';
        msgDiv.innerHTML = `<i data-lucide="cpu"></i><span>${text}</span>`;
        chatStream.appendChild(msgDiv);
        lucide.createIcons({ root: msgDiv });
        scrollToBottom();
    };

    // Patient Switching Logic
    const setupPatientRows = () => {
        const rows = document.querySelectorAll('.active-patient-row');
        rows.forEach(row => {
            // Remove old listener to avoid duplicates if re-running
            const newRow = row.cloneNode(true);
            row.parentNode.replaceChild(newRow, row);
            
            newRow.addEventListener('click', () => {
                document.querySelectorAll('.active-patient-row').forEach(r => r.classList.remove('selected-row'));
                newRow.classList.add('selected-row');

                activePatientName = newRow.getAttribute('data-patient-name') || 'Patient';
                activePatientId = newRow.getAttribute('data-patient-id') || '#CW-000';
                activePatientDiagnosis = newRow.getAttribute('data-diagnosis') || 'Monitoring';

                // Reset chat context
                criticalAlert.style.display = 'none';
                chatStream.innerHTML = `
                    <div class="system-message">
                        <i data-lucide="cpu"></i>
                        <span>Walker initialized for ${activePatientName}. Traversing: <code>[${activePatientDiagnosis}]</code></span>
                    </div>
                    <div class="message msg-agent">
                        <div class="bubble 3d-bubble">Namaste ${activePatientName.split(' ')[0]} ji, checking in on your recovery. How are you feeling today?</div>
                        <div class="meta">CareWalker Agent • Just now</div>
                    </div>
                `;
                lucide.createIcons({ root: chatStream });
                
                // Update input placeholder
                chatInput.placeholder = `Type reply as ${activePatientName.split(' ')[0]} (e.g. 'I feel dizzy and have chest pain' or 'I am fine')...`;
            });
        });
    };
    setupPatientRows();

    // MOCK by_llm() ENGINE
    const evaluateInput = async (text) => {
        // Patient inputs message
        addMessage('patient', text, activePatientName);
        chatInput.value = '';
        chatInput.disabled = true;
        sendBtn.disabled = true;

        await new Promise(r => setTimeout(r, 1000));
        addSystemMessage('Interpreting reply via <code>by_llm()</code>...');
        
        await new Promise(r => setTimeout(r, 1500));

        const lowerText = text.toLowerCase();
        // Danger Keywords
        if (lowerText.includes('pain') || lowerText.includes('dizzy') || lowerText.includes('chest') || lowerText.includes('breath')) {
            addSystemMessage('<strong style="color:var(--color-danger)">Risk Threshold Crossed. Action Required.</strong>');
            
            // Trigger Auto Alert
            criticalAlert.style.display = 'flex';
            rajeshStatus.innerHTML = '<span class="badge badge-red">CRITICAL - Review Required</span>';
            
            // Highlight row
            document.querySelector('.active-patient-row').style.background = 'var(--color-danger-light)';
        } 
        // Success/Stable Keywords
        else if (lowerText.includes('fine') || lowerText.includes('good') || lowerText.includes('better') || lowerText.includes('okay') || lowerText.includes('no')) {
            addSystemMessage('Patient is stable. No new risks detected.');
            addMessage('agent', 'Glad to hear you are feeling well. I will check in tomorrow. Namaste!', 'CareWalker Agent');
        } 
        // Unknown input
        else {
            addSystemMessage('Information logged. Assessing baseline drift...');
            await new Promise(r => setTimeout(r, 1000));
            addMessage('agent', `Thank you for the update ${activePatientName.split(' ')[0]}. Is there anything else you want to report?`, 'CareWalker Agent');
        }

        chatInput.disabled = false;
        sendBtn.disabled = false;
        chatInput.focus();
    };

    sendBtn.addEventListener('click', () => {
        if (chatInput.value.trim() !== '') {
            evaluateInput(chatInput.value);
        }
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && chatInput.value.trim() !== '') {
            evaluateInput(chatInput.value);
        }
    });

    // Modal Events
    reviewBtn.addEventListener('click', () => {
        reviewModal.classList.add('active');
    });

    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            reviewModal.classList.remove('active');
            addPatientModal.classList.remove('active');
            settingsModal.classList.remove('active');
            
            if (criticalAlert.style.display === 'flex') {
                criticalAlert.style.display = 'none';
                rajeshStatus.innerHTML = '<span class="badge badge-green">Stable / Monitoring</span>';
                document.querySelector('.active-patient-row').style.background = 'transparent';
                addSystemMessage('Alert acknowledged by Doctor. Returning to standard monitoring protocol.');
            }
        });
    });

    // Add Patient Flow
    addPatientBtn.addEventListener('click', () => {
        addPatientModal.classList.add('active');
    });

    submitPatientBtn.addEventListener('click', () => {
        const name = document.getElementById('new-patient-name').value || 'Anil Kapoor';
        const diagnosis = document.getElementById('new-patient-diagnosis').value || 'Hypertension';
        const id = document.getElementById('new-patient-id').value || '#CW-501';
        
        // Extract initials
        const initials = name.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase();

        const tbody = document.getElementById('patient-list');
        const newRow = document.createElement('tr');
        newRow.className = 'active-patient-row';
        newRow.setAttribute('data-patient-name', name);
        newRow.setAttribute('data-patient-id', id);
        newRow.setAttribute('data-diagnosis', diagnosis);
        
        newRow.innerHTML = `
            <td>
                <div class="patient-cell">
                    <div class="avatar" style="background:var(--indian-green)">${initials}</div>
                    <div>
                        <strong>${name}</strong>
                        <div class="text-sm">${id}</div>
                    </div>
                </div>
            </td>
            <td>${diagnosis}</td>
            <td><span class="badge badge-green">Spawning Agent...</span></td>
        `;
        
        // Insert at top
        tbody.insertBefore(newRow, tbody.firstChild);
        
        // Setup click listener for the new row
        setupPatientRows();
        
        // Close modal and reset
        addPatientModal.classList.remove('active');
        document.getElementById('new-patient-name').value = '';
        document.getElementById('new-patient-diagnosis').value = '';
        document.getElementById('new-patient-id').value = '';

        // Simulate agent spawning
        setTimeout(() => {
            newRow.querySelector('td:last-child').innerHTML = '<span class="badge badge-green">Stable</span>';
        }, 3000);
    });

    // Reset Sandbox
    resetChat.addEventListener('click', () => {
        criticalAlert.style.display = 'none';
        reviewModal.classList.remove('active');
        rajeshStatus.innerHTML = '<span class="badge badge-green">Stable / Monitoring</span>';
        const selectedRow = document.querySelector('.active-patient-row.selected-row');
        if (selectedRow) selectedRow.style.background = 'transparent';
        
        // Reset Chat
        chatStream.innerHTML = `
            <div class="system-message">
                <i data-lucide="cpu"></i>
                <span>Walker initialized for ${activePatientName}. Traversing: <code>[${activePatientDiagnosis}]</code></span>
            </div>
            <div class="message msg-agent">
                <div class="bubble 3d-bubble">Namaste ${activePatientName.split(' ')[0]} ji, checking in on your recovery. How are you feeling today?</div>
                <div class="meta">CareWalker Agent • Just now</div>
            </div>
        `;
        lucide.createIcons({ root: chatStream });
        chatInput.placeholder = `Type reply as ${activePatientName.split(' ')[0]} (e.g. 'I feel dizzy and have chest pain' or 'I am fine')...`;
    });
});
