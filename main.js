/**
 * Shared JavaScript for Kang Min-jung Portfolio
 * Handles Theme Toggle, Mobile Navigation, Header Scrolled style, and Lightbox Gallery
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Header Scrolled Effect
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // 2. Mobile Menu Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      
      // Change icon
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('active')) {
          icon.className = 'fa-solid fa-xmark';
        } else {
          icon.className = 'fa-solid fa-bars';
        }
      }
    });

    // Close menu when clicking a nav-link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  // 3. Admin State Management
  const adminLoginBtn = document.getElementById('admin-login-btn');
  const adminModal = document.getElementById('admin-modal');
  const adminModalClose = document.getElementById('admin-modal-close');
  const adminLoginForm = document.getElementById('admin-login-form');
  const adminLoginMsg = document.getElementById('admin-login-msg');

  // 8. In-place Text Editing (contenteditable)
  const setupEditableTexts = () => {
    const editableElements = document.querySelectorAll('.editable-text');
    const isAdmin = localStorage.getItem('portfolio_admin_logged') === 'true';

    editableElements.forEach(el => {
      const key = el.getAttribute('data-key');
      if (!key) return;

      // Load saved content if exists
      const savedContent = localStorage.getItem('portfolio_text_' + key);
      if (savedContent !== null) {
        el.innerHTML = savedContent;
      }

      // Toggle contenteditable
      if (isAdmin) {
        el.setAttribute('contenteditable', 'true');
      } else {
        el.removeAttribute('contenteditable');
      }

      // Bind listener to save on blur (only bind once)
      if (!el.dataset.listenerBound) {
        el.addEventListener('blur', () => {
          localStorage.setItem('portfolio_text_' + key, el.innerHTML);
        });
        el.dataset.listenerBound = 'true';
      }
    });
  };

  const updateAdminUI = () => {
    const isAdmin = localStorage.getItem('portfolio_admin_logged') === 'true';
    
    if (isAdmin) {
      document.body.classList.add('admin-active');
      if (adminLoginBtn) {
        adminLoginBtn.innerHTML = '<i class="fa-solid fa-unlock-keyhole"></i>';
        adminLoginBtn.style.color = 'var(--primary)';
        adminLoginBtn.style.borderColor = 'var(--primary)';
        adminLoginBtn.title = '관리자 로그아웃';
      }
      
      // Inject Floating Admin Badge
      let adminBadge = document.getElementById('admin-badge');
      if (!adminBadge) {
        adminBadge = document.createElement('div');
        adminBadge.id = 'admin-badge';
        adminBadge.className = 'admin-badge';
        adminBadge.innerHTML = `
          <i class="fa-solid fa-user-shield"></i>
          <span>관리자 모드</span>
          <button id="admin-logout-btn" class="admin-logout-btn">로그아웃</button>
        `;
        document.body.appendChild(adminBadge);
        
        const logoutBtn = adminBadge.querySelector('#admin-logout-btn');
        if (logoutBtn) {
          logoutBtn.addEventListener('click', handleLogout);
        }
      }
    } else {
      document.body.classList.remove('admin-active');
      if (adminLoginBtn) {
        adminLoginBtn.innerHTML = '<i class="fa-solid fa-user-lock"></i>';
        adminLoginBtn.style.color = '';
        adminLoginBtn.style.borderColor = '';
        adminLoginBtn.title = '관리자 로그인';
      }
      
      const adminBadge = document.getElementById('admin-badge');
      if (adminBadge) {
        adminBadge.remove();
      }
    }

    // Initialize/Refresh in-place editing
    setupEditableTexts();
  };

  const handleLogout = () => {
    if (confirm('관리자 모드를 로그아웃 하시겠습니까?')) {
      localStorage.setItem('portfolio_admin_logged', 'false');
      updateAdminUI();
      if (typeof renderCertificates === 'function') {
        renderCertificates();
      }
      if (typeof renderActivities === 'function') {
        renderActivities();
      }
    }
  };

  // Initial call on load
  updateAdminUI();

  if (adminLoginBtn && adminModal) {
    adminLoginBtn.addEventListener('click', () => {
      const isAdmin = localStorage.getItem('portfolio_admin_logged') === 'true';
      if (isAdmin) {
        handleLogout();
      } else {
        adminModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        if (adminLoginMsg) adminLoginMsg.style.display = 'none';
        if (adminLoginForm) adminLoginForm.reset();
      }
    });

    const closeAdminModal = () => {
      adminModal.classList.remove('active');
      document.body.style.overflow = '';
    };

    if (adminModalClose) {
      adminModalClose.addEventListener('click', closeAdminModal);
    }

    adminModal.addEventListener('click', (e) => {
      if (e.target === adminModal) {
        closeAdminModal();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && adminModal.classList.contains('active')) {
        closeAdminModal();
      }
    });
  }

  // Handle Admin Login Mock Submission
  if (adminLoginForm && adminLoginMsg) {
    adminLoginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const adminId = document.getElementById('admin-id').value.trim();
      const adminPw = document.getElementById('admin-pw').value;

      // Mock Credentials Check: admin / 1234
      if (adminId === 'admin' && adminPw === '1234') {
        adminLoginMsg.style.color = 'var(--primary)';
        adminLoginMsg.textContent = '로그인 성공! 관리자 모드가 활성화되었습니다.';
        adminLoginMsg.style.display = 'block';
        
        localStorage.setItem('portfolio_admin_logged', 'true');
        updateAdminUI();
        
        if (typeof renderCertificates === 'function') {
          renderCertificates();
        }
        if (typeof renderActivities === 'function') {
          renderActivities();
        }

        setTimeout(() => {
          adminModal.classList.remove('active');
          document.body.style.overflow = '';
        }, 1000);
      } else {
        adminLoginMsg.style.color = '#ef4444';
        adminLoginMsg.textContent = '아이디 또는 비밀번호가 올바르지 않습니다.';
        adminLoginMsg.style.display = 'block';
      }
    });
  }

  // 4. Activity Filter (Timeline page)
  const filterBtns = document.querySelectorAll('.filter-btn');
  let currentFilter = 'all';

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter');
        if (typeof renderActivities === 'function') {
          renderActivities();
        }
      });
    });
  }

  // 5. Dynamic Lightbox / Modal & Admin Actions for Certificates Gallery
  const galleryGrid = document.querySelector('.gallery-grid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');

  // Load Certificates data from localStorage or default
  function loadCertificates() {
    const data = localStorage.getItem('portfolio_certificates');
    if (!data) {
      const defaultCerts = [
        {
          id: "cert-1",
          img: "images/KakaoTalk_20260703_134848410.jpg",
          title: "심폐소생술 동아리 회장 위임 증명",
          desc: "심폐소생술(CPR) 동아리의 1학년 회장 활동을 증명하는 서류입니다."
        },
        {
          id: "cert-2",
          img: "images/KakaoTalk_20260703_134848410_01.jpg",
          title: "RCY 대한적십자사 단원증",
          desc: "청소년적십자(RCY) 단원으로서 수행한 인도주의 및 봉사 활동 증빙 서류입니다."
        },
        {
          id: "cert-3",
          img: "images/KakaoTalk_20260703_134848410_02.jpg",
          title: "굿네이버스 행정 봉사활동 확인서",
          desc: "비영리단체 굿네이버스 행정 지원 업무를 성실히 이수한 것에 대한 증명서입니다."
        },
        {
          id: "cert-4",
          img: "images/KakaoTalk_20260703_134848410_03.jpg",
          title: "에코프로 서포터즈 활동 수료증",
          desc: "친환경 기후 위기 캠페인 및 공익 프로젝트를 성공적으로 완수한 서포터즈 수료증입니다."
        },
        {
          id: "cert-5",
          img: "images/KakaoTalk_20260703_134848410_04.jpg",
          title: "대학혁신지원사업 활동 이수증",
          desc: "8주간 전공 역량 강화를 위한 혁신 연구 소그룹 과제를 성실히 수행한 이수증입니다."
        },
        {
          id: "cert-6",
          img: "images/KakaoTalk_20260703_134848410_05.jpg",
          title: "위즈포레 아동 복지 봉사 확인서",
          desc: "발달장애 아동들의 맞춤 교육 지원 봉사 활동을 지속적으로 참여했음을 증빙하는 서류입니다."
        },
        {
          id: "cert-7",
          img: "images/KakaoTalk_20260703_134848410_06.png",
          title: "부산광역시 보건 연수/교육 이수증",
          desc: "부산광역시 주관 하에 개설된 보건 역량 및 응급 안전 교육을 정상 이수한 수료서입니다."
        },
        {
          id: "cert-8",
          img: "images/KakaoTalk_20260703_134848410_07.jpg",
          title: "학업 성적 증명 (GPA 4.03)",
          desc: "대학 학업 기간 동안 성실함과 전문성을 검증해 주는 평점 4.03의 공식 성적 기록서입니다."
        }
      ];
      localStorage.setItem('portfolio_certificates', JSON.stringify(defaultCerts));
      return defaultCerts;
    }
    return JSON.parse(data);
  }

  // Render certificates grid
  function renderCertificates() {
    if (!galleryGrid) return;
    const certs = loadCertificates();
    galleryGrid.innerHTML = certs.map(cert => {
      const hasImg = cert.img && cert.img !== 'none' && cert.img !== '';
      const imgHTML = hasImg ? `
        <div class="gallery-img-wrapper">
          <img src="${cert.img}" alt="${cert.title}" class="gallery-img">
          <div class="gallery-overlay">
            <i class="fa-solid fa-magnifying-glass-plus gallery-overlay-icon"></i>
          </div>
        </div>
      ` : `
        <div class="gallery-img-wrapper placeholder-img-wrapper" style="display: flex; align-items: center; justify-content: center; background-color: var(--bg-tertiary); aspect-ratio: 4/3; border-radius: calc(var(--border-radius) - 4px); border: 1px solid var(--border-color); color: var(--text-muted); font-size: 3rem; margin-bottom: 16px;">
          <i class="fa-solid fa-award"></i>
        </div>
      `;

      return `
        <div class="glass-card gallery-card" data-id="${cert.id}">
          ${imgHTML}
          <h3 class="gallery-title">${cert.title}</h3>
          <p class="gallery-desc">${cert.desc}</p>
          <div class="admin-only admin-only-flex gallery-admin-actions" style="margin-top: 15px; gap: 10px;">
            <button class="btn btn-secondary edit-cert-btn" data-id="${cert.id}" style="padding: 6px 12px; font-size: 0.85rem; width: auto;"><i class="fa-solid fa-pen-to-square"></i> 수정</button>
            <button class="btn btn-danger delete-cert-btn" data-id="${cert.id}" style="padding: 6px 12px; font-size: 0.85rem; width: auto; background-color: #ef4444;"><i class="fa-solid fa-trash"></i> 삭제</button>
          </div>
        </div>
      `;
    }).join('');
  }

  // Initialize Gallery events
  if (galleryGrid) {
    renderCertificates();

    // Event Delegation for Lightbox & Admin Buttons
    galleryGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.gallery-card');
      const editBtn = e.target.closest('.edit-cert-btn');
      const deleteBtn = e.target.closest('.delete-cert-btn');

      if (editBtn) {
        e.stopPropagation();
        const id = editBtn.getAttribute('data-id');
        openCertModal(id);
        return;
      }

      if (deleteBtn) {
        e.stopPropagation();
        const id = deleteBtn.getAttribute('data-id');
        deleteCertificate(id);
        return;
      }

      if (card && lightbox && lightboxImg) {
        const img = card.querySelector('.gallery-img');
        const title = card.querySelector('.gallery-title');
        const desc = card.querySelector('.gallery-desc');

        if (img) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          
          if (lightboxTitle && title) lightboxTitle.textContent = title.textContent;
          if (lightboxDesc && desc) lightboxDesc.textContent = desc.textContent;
          
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      }
    });

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(() => {
        lightboxImg.src = '';
      }, 300);
    };

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // 6. Photo Modal & Admin Logic (certificates.html)
  const addCertBtn = document.getElementById('add-cert-btn');
  const certModal = document.getElementById('cert-modal');
  const certModalClose = document.getElementById('cert-modal-close');
  const certForm = document.getElementById('cert-form');
  const fileInput = document.getElementById('cert-file-input');
  const imgPreviewContainer = document.getElementById('img-preview-container');
  const imgPreview = document.getElementById('img-preview');
  const urlInput = document.getElementById('cert-url-input');
  const imgTypeRadios = document.querySelectorAll('input[name="img-type"]');
  const imgFileGroup = document.getElementById('img-file-group');
  const imgUrlGroup = document.getElementById('img-url-group');

  let selectedImgData = ''; // Base64 image store
  let isImgDeleted = false;

  const openCertModal = (id = null) => {
    selectedImgData = '';
    isImgDeleted = false;
    if (imgPreview) imgPreview.src = '';
    if (imgPreviewContainer) imgPreviewContainer.style.display = 'none';
    if (fileInput) fileInput.value = '';
    if (urlInput) urlInput.value = '';
    if (certForm) certForm.reset();

    // Default to file radio
    const fileRadio = document.querySelector('input[name="img-type"][value="file"]');
    if (fileRadio) {
      fileRadio.checked = true;
      if (imgFileGroup) imgFileGroup.style.display = 'block';
      if (imgUrlGroup) imgUrlGroup.style.display = 'none';
    }

    if (id) {
      const certModalTitle = document.getElementById('cert-modal-title');
      if (certModalTitle) certModalTitle.textContent = '사진/자격증 정보 수정';
      document.getElementById('cert-edit-id').value = id;

      const certs = loadCertificates();
      const cert = certs.find(c => c.id === id);
      if (cert) {
        document.getElementById('cert-title-input').value = cert.title;
        document.getElementById('cert-desc-input').value = cert.desc;
        
        if (cert.img && cert.img !== 'none' && cert.img !== '') {
          if (cert.img.startsWith('data:')) {
            selectedImgData = cert.img;
            if (imgPreview) imgPreview.src = cert.img;
            if (imgPreviewContainer) imgPreviewContainer.style.display = 'block';
          } else {
            const urlRadio = document.querySelector('input[name="img-type"][value="url"]');
            if (urlRadio) {
              urlRadio.checked = true;
              if (imgFileGroup) imgFileGroup.style.display = 'none';
              if (imgUrlGroup) imgUrlGroup.style.display = 'block';
            }
            if (urlInput) urlInput.value = cert.img;
          }
        } else {
          isImgDeleted = true;
          if (imgPreviewContainer) imgPreviewContainer.style.display = 'none';
        }
      }
    } else {
      const certModalTitle = document.getElementById('cert-modal-title');
      if (certModalTitle) certModalTitle.textContent = '새 사진/자격증 추가';
      document.getElementById('cert-edit-id').value = '';
    }

    if (certModal) {
      certModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeCertModal = () => {
    if (certModal) {
      certModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  if (addCertBtn) {
    addCertBtn.addEventListener('click', () => openCertModal());
  }

  if (certModalClose) {
    certModalClose.addEventListener('click', closeCertModal);
  }

  if (certModal) {
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) closeCertModal();
    });
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && certModal.classList.contains('active')) {
        closeCertModal();
      }
    });
  }

  if (imgTypeRadios.length > 0) {
    imgTypeRadios.forEach(radio => {
      radio.addEventListener('change', (e) => {
        if (e.target.value === 'file') {
          if (imgFileGroup) imgFileGroup.style.display = 'block';
          if (imgUrlGroup) imgUrlGroup.style.display = 'none';
        } else {
          if (imgFileGroup) imgFileGroup.style.display = 'none';
          if (imgUrlGroup) imgUrlGroup.style.display = 'block';
        }
      });
    });
  }

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          selectedImgData = event.target.result;
          isImgDeleted = false;
          if (imgPreview) imgPreview.src = selectedImgData;
          if (imgPreviewContainer) imgPreviewContainer.style.display = 'block';
        };
        reader.readAsDataURL(file);
      }
    });
  }

  const removeCertImgBtn = document.getElementById('remove-cert-img-btn');
  if (removeCertImgBtn) {
    removeCertImgBtn.addEventListener('click', () => {
      isImgDeleted = true;
      selectedImgData = '';
      if (imgPreview) imgPreview.src = '';
      if (imgPreviewContainer) imgPreviewContainer.style.display = 'none';
      if (fileInput) fileInput.value = '';
      if (urlInput) urlInput.value = '';
    });
  }

  if (certForm) {
    certForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const editId = document.getElementById('cert-edit-id').value;
      const title = document.getElementById('cert-title-input').value.trim();
      const desc = document.getElementById('cert-desc-input').value.trim();
      const imgType = document.querySelector('input[name="img-type"]:checked').value;
      
      let img = '';
      if (imgType === 'file') {
        if (isImgDeleted) {
          img = 'none';
        } else if (selectedImgData) {
          img = selectedImgData;
        } else if (editId) {
          const certs = loadCertificates();
          const existing = certs.find(c => c.id === editId);
          if (existing) img = existing.img;
        }
      } else {
        if (urlInput) img = urlInput.value.trim();
        if (!img) {
          img = 'none';
        }
      }

      const certs = loadCertificates();

      if (editId) {
        const index = certs.findIndex(c => c.id === editId);
        if (index !== -1) {
          certs[index].title = title;
          certs[index].desc = desc;
          certs[index].img = img;
        }
      } else {
        const newCert = {
          id: 'cert-' + Date.now(),
          title: title,
          desc: desc,
          img: img
        };
        certs.push(newCert);
      }

      localStorage.setItem('portfolio_certificates', JSON.stringify(certs));
      renderCertificates();
      closeCertModal();
    });
  }

  const deleteCertificate = (id) => {
    if (confirm('이 사진/자격증을 삭제하시겠습니까?')) {
      const certs = loadCertificates();
      const filtered = certs.filter(c => c.id !== id);
      localStorage.setItem('portfolio_certificates', JSON.stringify(filtered));
      renderCertificates();
    }
  };

  // 7. Profile Photo Administration (index.html)
  const profileAvatarDisplay = document.getElementById('profile-avatar-display');
  const profileAvatarTrigger = document.getElementById('profile-avatar-trigger');
  const profileImgModal = document.getElementById('profile-img-modal');
  const profileImgModalClose = document.getElementById('profile-img-modal-close');
  const profileImgForm = document.getElementById('profile-img-form');
  const profileFileInput = document.getElementById('profile-file-input');
  const profileUrlInput = document.getElementById('profile-url-input');
  const resetProfileImgBtn = document.getElementById('reset-profile-img-btn');

  const renderProfileImage = () => {
    if (!profileAvatarDisplay) return;
    const savedImg = localStorage.getItem('portfolio_profile_img');
    if (savedImg) {
      profileAvatarDisplay.innerHTML = `<img src="${savedImg}" alt="강민정 프로필" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;">`;
    } else {
      profileAvatarDisplay.innerHTML = `<i class="fa-solid fa-user-doctor"></i>`;
    }
  };

  // Initial load profile image
  renderProfileImage();

  if (profileAvatarTrigger && profileImgModal) {
    profileAvatarTrigger.addEventListener('click', () => {
      // Only open if admin is logged in
      const isAdmin = localStorage.getItem('portfolio_admin_logged') === 'true';
      if (!isAdmin) return;

      profileImgModal.classList.add('active');
      document.body.style.overflow = 'hidden';
      
      const fileRadio = profileImgModal.querySelector('input[name="profile-img-type"][value="file"]');
      if (fileRadio) {
        fileRadio.checked = true;
        profileImgModal.querySelector('#profile-file-group').style.display = 'block';
        profileImgModal.querySelector('#profile-url-group').style.display = 'none';
      }
      
      if (profileFileInput) profileFileInput.value = '';
      if (profileUrlInput) profileUrlInput.value = '';
    });

    const closeProfileImgModal = () => {
      profileImgModal.classList.remove('active');
      document.body.style.overflow = '';
    };

    if (profileImgModalClose) {
      profileImgModalClose.addEventListener('click', closeProfileImgModal);
    }

    profileImgModal.addEventListener('click', (e) => {
      if (e.target === profileImgModal) closeProfileImgModal();
    });

    const profileImgTypeRadios = profileImgModal.querySelectorAll('input[name="profile-img-type"]');
    profileImgTypeRadios.forEach(radio => {
      radio.addEventListener('change', (e) => {
        if (e.target.value === 'file') {
          profileImgModal.querySelector('#profile-file-group').style.display = 'block';
          profileImgModal.querySelector('#profile-url-group').style.display = 'none';
        } else {
          profileImgModal.querySelector('#profile-file-group').style.display = 'none';
          profileImgModal.querySelector('#profile-url-group').style.display = 'block';
        }
      });
    });

    let selectedProfileImgData = '';
    if (profileFileInput) {
      profileFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            selectedProfileImgData = event.target.result;
          };
          reader.readAsDataURL(file);
        }
      });
    }

    if (profileImgForm) {
      profileImgForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const imgType = profileImgModal.querySelector('input[name="profile-img-type"]:checked').value;
        let img = '';
        if (imgType === 'file') {
          img = selectedProfileImgData;
          if (!img) {
            alert('이미지 파일을 선택해 주세요.');
            return;
          }
        } else {
          if (profileUrlInput) img = profileUrlInput.value.trim();
          if (!img) {
            alert('이미지 URL을 입력해 주세요.');
            return;
          }
        }

        localStorage.setItem('portfolio_profile_img', img);
        renderProfileImage();
        closeProfileImgModal();
      });
    }

    if (resetProfileImgBtn) {
      resetProfileImgBtn.addEventListener('click', () => {
        if (confirm('프로필 이미지를 기본 아이콘으로 초기화하시겠습니까?')) {
          localStorage.removeItem('portfolio_profile_img');
          renderProfileImage();
          closeProfileImgModal();
        }
      });
    }
  }

  // 9. Activities Timeline Administration (activities.html)
  const timeline = document.querySelector('.timeline');
  const addActBtn = document.getElementById('add-act-btn');
  const actModal = document.getElementById('act-modal');
  const actModalClose = document.getElementById('act-modal-close');
  const actForm = document.getElementById('act-form');

  function loadActivities() {
    const data = localStorage.getItem('portfolio_activities');
    if (!data) {
      // Default activities (excluding the Busan Metropolitan Health Education, as requested!)
      const defaultActs = [
        {
          id: "act-1",
          date: "2년 활동 (1학년 회장 역임)",
          title: "교내 심폐소생술 동아리 활동",
          org: "교내 학부 동아리",
          icon: "fa-school",
          category: "club",
          desc: "동아리 1학년 회장으로서 응급 처치 교육 프로그램을 직접 기획 및 운영하고 부원들의 실습 과정을 조율하며 위급 상황 대처 및 리더십 역량을 길렀습니다.",
          tags: ["심폐소생술(CPR)", "리더십", "응급처치 교육"]
        },
        {
          id: "act-2",
          date: "2년 활동",
          title: "RCY 대한적십자 회원",
          org: "대한적십자사 (Red Cross Youth)",
          icon: "fa-square-h",
          category: "volunteer",
          desc: "적십자 인도주의 이념을 전파하기 위해 정기 헌혈 독려 캠페인 및 응급구조 교육 이수에 동참하고 지역 사회 복지 연계 봉사 활동에 지속해서 협력했습니다.",
          tags: ["인도주의", "헌혈 캠페인", "응급구조"]
        },
        {
          id: "act-3",
          date: "1개월 활동",
          title: "굿네이버스 행정 봉사",
          org: "국제구호개발 NGO 굿네이버스",
          icon: "fa-globe",
          category: "ngo volunteer",
          desc: "후원자 관리 및 아동 후원 기부 내역 전산 입력, 문서 분류 등 NGO 기관의 실제 비영리 운영과 관련된 실무 행정 및 조직 관리 보조 역할을 성실히 수행했습니다.",
          tags: ["비영리단체(NGO)", "행정 실무", "데이터 관리"]
        },
        {
          id: "act-4",
          date: "1개월 활동",
          title: "굿네이버스 에코프로 서포터즈",
          org: "굿네이버스 에코프로",
          icon: "fa-seedling",
          category: "ngo",
          desc: "기후 변화와 친환경 라이프스타일에 관한 공익 프로젝트를 기획 및 마케팅하고 에코 실천 가이드를 대중에게 알리는 에코 서포터즈 업무를 활발히 전개했습니다.",
          tags: ["환경 캠페인", "공익 프로젝트", "대외 홍보"]
        },
        {
          id: "act-5",
          date: "8주 이수",
          title: "대학혁신지원사업 소그룹 활동",
          org: "대학 혁신 지원단",
          icon: "fa-book",
          category: "academic",
          desc: "대학 교육 혁신과 역량 강화를 위해 팀 단위로 조직된 전공 심화 과제 소그룹에 참여하여 논문 공동 리서치 및 학술적 역량 교류 과제를 적극 수행했습니다.",
          tags: ["학술 연구", "팀 협력", "문제해결 역량"]
        },
        {
          id: "act-6",
          date: "정기 활동",
          title: "위즈포레 발달장애 아동 봉사",
          org: "위즈포레 돌봄기관",
          icon: "fa-child-reaching",
          category: "volunteer",
          desc: "사회적 관심과 특수 지원이 필요한 발달장애 아동들의 학습 보조 및 사회성 촉진 활동을 보조하고, 아동 개개인의 성향에 맞춘 돌봄 서비스를 지원했습니다.",
          tags: ["아동 돌봄", "특수 교육 지원", "공감 및 케어"]
        }
      ];
      localStorage.setItem('portfolio_activities', JSON.stringify(defaultActs));
      return defaultActs;
    }
    return JSON.parse(data);
  }

  function renderActivities() {
    if (!timeline) return;
    const acts = loadActivities();
    
    // Filter activities dynamically
    const filteredActs = acts.filter(act => {
      if (currentFilter === 'all') return true;
      const categories = act.category.split(' ');
      return categories.includes(currentFilter);
    });

    timeline.innerHTML = filteredActs.map((act, index) => {
      const sideClass = index % 2 === 0 ? 'left' : 'right';
      return `
        <div class="timeline-item ${sideClass}" data-category="${act.category}" data-id="${act.id}">
          <div class="glass-card timeline-content">
            <span class="timeline-date editable-text" data-key="act-${act.id}-date">${act.date}</span>
            <h3 class="timeline-title editable-text" data-key="act-${act.id}-title">${act.title}</h3>
            <span class="timeline-org"><i class="fa-solid ${act.icon}"></i> <span class="editable-text" data-key="act-${act.id}-org">${act.org}</span></span>
            <p class="timeline-desc editable-text" data-key="act-${act.id}-desc">${act.desc}</p>
            <div class="timeline-tags">
              ${act.tags.map((tag, tIndex) => `<span class="timeline-tag editable-text" data-key="act-${act.id}-tag-${tIndex}">${tag}</span>`).join('')}
            </div>
            <div class="admin-only admin-only-flex timeline-admin-actions" style="margin-top: 15px; gap: 10px;">
              <button class="btn btn-secondary edit-act-btn" data-id="${act.id}" style="padding: 6px 12px; font-size: 0.85rem; width: auto;"><i class="fa-solid fa-pen-to-square"></i> 수정</button>
              <button class="btn btn-danger delete-act-btn" data-id="${act.id}" style="padding: 6px 12px; font-size: 0.85rem; width: auto; background-color: #ef4444;"><i class="fa-solid fa-trash"></i> 삭제</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Rebind inline editable texts
    if (typeof setupEditableTexts === 'function') {
      setupEditableTexts();
    }
  }

  // Initialize Timeline rendering and delegation
  if (timeline) {
    renderActivities();

    timeline.addEventListener('click', (e) => {
      const editBtn = e.target.closest('.edit-act-btn');
      const deleteBtn = e.target.closest('.delete-act-btn');

      if (editBtn) {
        e.stopPropagation();
        const id = editBtn.getAttribute('data-id');
        openActModal(id);
        return;
      }

      if (deleteBtn) {
        e.stopPropagation();
        const id = deleteBtn.getAttribute('data-id');
        deleteActivity(id);
        return;
      }
    });
  }

  const openActModal = (id = null) => {
    if (actForm) actForm.reset();
    
    const checkboxes = document.querySelectorAll('input[name="act-category"]');
    checkboxes.forEach(cb => cb.checked = false);

    if (id) {
      const actModalTitle = document.getElementById('act-modal-title');
      if (actModalTitle) actModalTitle.textContent = '활동사항 정보 수정';
      document.getElementById('act-edit-id').value = id;

      const acts = loadActivities();
      const act = acts.find(a => a.id === id);
      if (act) {
        document.getElementById('act-date-input').value = act.date;
        document.getElementById('act-title-input').value = act.title;
        document.getElementById('act-org-input').value = act.org;
        document.getElementById('act-icon-select').value = act.icon;
        document.getElementById('act-desc-input').value = act.desc;
        document.getElementById('act-tags-input').value = act.tags.join(', ');
        
        const categories = act.category.split(' ');
        categories.forEach(cat => {
          const cb = document.querySelector(`input[name="act-category"][value="${cat}"]`);
          if (cb) cb.checked = true;
        });
      }
    } else {
      const actModalTitle = document.getElementById('act-modal-title');
      if (actModalTitle) actModalTitle.textContent = '새 활동사항 추가';
      document.getElementById('act-edit-id').value = '';
    }

    if (actModal) {
      actModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeActModal = () => {
    if (actModal) {
      actModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  if (addActBtn) {
    addActBtn.addEventListener('click', () => openActModal());
  }

  if (actModalClose) {
    actModalClose.addEventListener('click', closeActModal);
  }

  if (actModal) {
    actModal.addEventListener('click', (e) => {
      if (e.target === actModal) closeActModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && actModal.classList.contains('active')) {
        closeActModal();
      }
    });
  }

  if (actForm) {
    actForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const editId = document.getElementById('act-edit-id').value;
      const date = document.getElementById('act-date-input').value.trim();
      const title = document.getElementById('act-title-input').value.trim();
      const org = document.getElementById('act-org-input').value.trim();
      const icon = document.getElementById('act-icon-select').value;
      const desc = document.getElementById('act-desc-input').value.trim();
      
      const tagStr = document.getElementById('act-tags-input').value.trim();
      const tags = tagStr ? tagStr.split(',').map(t => t.trim()).filter(t => t !== '') : [];

      const checkedCategories = Array.from(document.querySelectorAll('input[name="act-category"]:checked')).map(cb => cb.value);
      if (checkedCategories.length === 0) {
        alert('카테고리를 최소 하나 선택해주세요.');
        return;
      }
      const category = checkedCategories.join(' ');

      const acts = loadActivities();

      if (editId) {
        const index = acts.findIndex(a => a.id === editId);
        if (index !== -1) {
          acts[index].date = date;
          acts[index].title = title;
          acts[index].org = org;
          acts[index].icon = icon;
          acts[index].desc = desc;
          acts[index].tags = tags;
          acts[index].category = category;
        }
      } else {
        const newAct = {
          id: 'act-' + Date.now(),
          date: date,
          title: title,
          org: org,
          icon: icon,
          desc: desc,
          tags: tags,
          category: category
        };
        acts.push(newAct);
      }

      localStorage.setItem('portfolio_activities', JSON.stringify(acts));
      renderActivities();
      closeActModal();
    });
  }

  const deleteActivity = (id) => {
    if (confirm('이 활동사항을 삭제하시겠습니까?')) {
      const acts = loadActivities();
      const filtered = acts.filter(a => a.id !== id);
      localStorage.setItem('portfolio_activities', JSON.stringify(filtered));
      renderActivities();
    }
  };

  // Expose renderActivities globally so updateAdminUI can trigger it
  window.renderActivities = renderActivities;
});
