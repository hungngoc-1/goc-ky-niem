// js/app.js
// Quản lý trạng thái màn hình hiện tại
let currentScreen = 'auth_main';

// Định nghĩa dữ liệu Mock Content (HTML) của các màn hình
const screens = {
    // ------------------------------------------
    // AUTH & FACE ID FLOW
    // ------------------------------------------
    auth_main: `
        <div class="screen text-center" style="display:flex; flex-direction:column; justify-content:center; align-items:center;">
            <div style="width: 100px; height: 100px; border-radius: 50%; background: var(--accent); color: white; display: flex; justify-content: center; align-items: center; font-size: 50px; margin-bottom: 20px; box-shadow: 0 10px 30px rgba(172, 59, 97, 0.4);">
                <i class="fa-solid fa-seedling"></i>
            </div>
            <h1 class="mb-1" style="font-size: 28px;">Góc Kỷ Niệm</h1>
            <p class="mb-4 text-secondary">Kết nối thế hệ - Lưu giữ di sản</p>
            
            <div style="width: 100%;">
                <p class="text-secondary mb-2" style="text-align: left; font-weight: 500;">Đăng nhập với vai trò:</p>
                <div style="display: flex; gap: 10px; margin-bottom: 20px;">
                    <button class="btn-outline" id="role-child" style="flex: 1; padding: 12px 10px;" onclick="window.selectedRole='child'; this.style.background='var(--accent)'; this.style.color='white'; document.getElementById('role-senior').style.background='transparent'; document.getElementById('role-senior').style.color='var(--text-primary)';"><i class="fa-solid fa-users"></i> Con/Cháu</button>
                    <button class="btn-outline" id="role-senior" style="flex: 1; padding: 12px 10px;" onclick="window.selectedRole='senior'; this.style.background='var(--accent)'; this.style.color='white'; document.getElementById('role-child').style.background='transparent'; document.getElementById('role-child').style.color='var(--text-primary)';"><i class="fa-solid fa-person-cane"></i> Ông/Bà</button>
                </div>
                
                <input type="text" class="input-field" placeholder="Tên tài khoản (Gõ bừa)">
                <input type="password" class="input-field" placeholder="Mật khẩu" value="123456">
                
                <button class="btn-primary mt-2" onclick="mockLogin()">Đăng nhập</button>
            </div>
            
            <p class="mt-4 text-secondary" style="font-size: 14px;">Chưa có tài khoản? <a href="#" onclick="navigate('auth_register')" style="color: var(--accent); font-weight: 500; text-decoration: none;">Đăng ký ngay</a></p>
        </div>
    `,
    auth_biometric: `
        <div class="screen text-center" style="display:flex; flex-direction:column; justify-content:center; align-items:center; position: relative;">
            <button onclick="mockLogout()" style="position: absolute; top: 15px; left: 15px; background: transparent; border: none; font-size: 16px; color: var(--text-secondary); z-index: 10;"><i class="fa-solid fa-right-from-bracket"></i> Đăng xuất</button>
            
            <div style="width: 80px; height: 80px; border-radius: 50%; background: url('https://ui-avatars.com/api/?name=User&background=4A7043&color=fff') center/cover; margin-bottom: 20px;"></div>
            <h2 class="mb-2">Chào mừng trở lại!</h2>
            <p class="text-secondary mb-4">Vui lòng xác thực để tiếp tục.</p>
            
            <div class="face-scanner-wrapper" id="biometric-scanner">
                <div class="face-scanner-bg"></div>
                <div class="scanner-laser" style="display: none;" id="biometric-laser"></div>
            </div>
            
            <p style="color: var(--text-secondary); font-weight: 500;" id="biometric-status">Chạm vào nút bên dưới để quét.</p>
            
            <button class="btn-primary mt-4" id="btn-scan" onclick="handleBiometricScan()"><i class="fa-solid fa-fingerprint"></i> Chạm để quét</button>
        </div>
    `,
    auth_register: `
        <div class="screen text-center" style="display:flex; flex-direction:column; justify-content:center; position: relative;">
            <button onclick="navigate('auth_main')" style="position: absolute; top: 15px; left: 15px; background: transparent; border: none; font-size: 20px; color: var(--text-primary); z-index: 10;"><i class="fa-solid fa-arrow-left"></i></button>
            <h2 class="mb-4">Tạo Tài Khoản</h2>
            <input type="text" class="input-field" placeholder="Họ và tên của bạn (VD: Tuấn Anh)">
            <input type="password" class="input-field" placeholder="Mật khẩu" value="123456">
            
            <p class="text-secondary mb-2" style="text-align: left; font-weight: 500;">Bạn là:</p>
            <div style="display: flex; gap: 10px; margin-bottom: 30px;">
                <button class="btn-outline" style="flex: 1; padding: 14px 10px;" onclick="window.selectedRole='child'; navigate('auth_link');"><i class="fa-solid fa-users"></i> Con/Cháu</button>
                <button class="btn-outline" style="flex: 1; padding: 14px 10px;" onclick="window.selectedRole='senior'; navigate('auth_link');"><i class="fa-solid fa-person-cane"></i> Ông/Bà</button>
            </div>
        </div>
    `,
    auth_link: `
        <div class="screen text-center" style="display:flex; flex-direction:column; justify-content:center; position: relative;">
            <button onclick="navigate('auth_register')" style="position: absolute; top: 15px; left: 15px; background: transparent; border: none; font-size: 20px; color: var(--text-primary); z-index: 10;"><i class="fa-solid fa-arrow-left"></i></button>
            <div style="font-size: 50px; color: var(--accent); margin-bottom: 20px;"><i class="fa-solid fa-link"></i></div>
            <h2 class="mb-2">Liên Kết Gia Đình</h2>
            <p class="text-secondary mb-4">Để AI học hỏi và tạo không gian chung, hãy liên kết với tài khoản người thân của bạn.</p>
            
            <input type="text" class="input-field" placeholder="Tên tài khoản người thân (VD: Ngoai_Ngoc)">
            <input type="password" class="input-field" placeholder="Mã xác nhận / Mật khẩu" value="123456">
            
            <button class="btn-primary mt-4" onclick="navigate('auth_face_id')"><i class="fa-solid fa-camera"></i> Xác thực Face ID</button>
            <button class="btn-outline mt-3" style="border: none; color: var(--text-secondary);" onclick="mockLogin()">Bỏ qua lúc này</button>
        </div>
    `,
    auth_face_id: `
        <div class="screen text-center" style="display:flex; flex-direction:column; justify-content:center; align-items:center;">
            <h2 class="mb-4">Nhận diện khuôn mặt</h2>
            <p class="text-secondary mb-4">Xác thực để liên kết & tạo Avatar AI chân thực.</p>
            
            <div class="face-scanner-wrapper">
                <div class="face-scanner-bg"></div>
                <div class="scanner-laser"></div>
            </div>
            
            <p style="color: var(--accent); font-weight: 500; animation: pulse 2s infinite;" id="scan-status">Đang quét... Vui lòng giữ yên khung hình.</p>
            
            <button class="btn-primary mt-4" style="background: #4CAF50; display: none;" id="btn-face-success" onclick="mockLogin()"><i class="fa-solid fa-check"></i> Hoàn tất xác thực</button>
        </div>
    `,
    ai_video_call: `
        <div class="screen video-call-screen">
            <!-- Avatar AI Background -->
            <div class="ai-avatar-video"></div>
            
            <!-- Overlay and Controls -->
            <div class="video-overlay">
                <!-- Header -->
                <div style="display: flex; justify-content: space-between; align-items: flex-start; z-index: 3;">
                    <div style="color: white; text-shadow: 0 2px 4px rgba(0,0,0,0.5);">
                        <h2 style="margin:0; font-size: 24px;">Bà Ngoại (AI)</h2>
                        <span style="font-size: 14px; opacity: 0.8;">00:15</span>
                    </div>
                </div>
                
                <!-- Camera Bản thân -->
                <div class="self-camera">
                    <div class="self-camera-inner"></div>
                </div>
                
                <!-- Bottom Area -->
                <div>
                    <!-- AI Watermark (Bắt buộc theo luật) -->
                    <div class="ai-watermark mb-4" style="background: rgba(0,0,0,0.5); padding: 5px 10px; border-radius: 12px; display: inline-flex; margin: 0 auto; margin-bottom: 20px;">
                        <i class="fa-solid fa-robot"></i> Hình ảnh mô phỏng bởi AI
                    </div>
                    
                    <!-- Controls -->
                    <div class="call-controls">
                        <button class="call-btn"><i class="fa-solid fa-microphone-lines-slash"></i></button>
                        <button class="call-btn end-call" onclick="navigate('family_dashboard')"><i class="fa-solid fa-phone-slash"></i></button>
                        <button class="call-btn"><i class="fa-solid fa-video"></i></button>
                    </div>
                </div>
            </div>
        </div>
    `,
    // ------------------------------------------
    // A. LANDING VÀ CHỌN VAI TRÒ
    // ------------------------------------------
    landing: `
        <div class="screen landing-screen text-center">
            <div class="hero-image mb-4" style="height: 250px; background: url('img/anh-gia-dinh.jpg') center/cover; border-radius: var(--border-radius-lg); position: relative; overflow: hidden; box-shadow: var(--card-shadow);">
                <div style="position: absolute; inset: 0; background: linear-gradient(to top, var(--bg-primary), transparent 80%);"></div>
            </div>
            
            <h1 class="mb-2" style="font-size: 28px;">Góc Kỷ Niệm</h1>
            <p class="mb-4 text-secondary" style="font-size: 16px; line-height: 1.5;">Giữ gìn ký ức, kết nối yêu thương qua thời gian.</p>
            
            <div class="action-buttons" style="display: flex; flex-direction: column; gap: 16px; margin-top: 40px;">
                <button class="btn-primary" style="padding: 18px; font-size: 18px;" onclick="navigate('family_dashboard')">
                    <i class="fa-solid fa-users mb-1" style="font-size: 24px; display:block;"></i>
                    Tôi là Con cháu
                </button>
                <button class="btn-outline" style="padding: 18px; font-size: 18px;" onclick="navigate('senior_welcome')">
                    <i class="fa-solid fa-person-cane mb-1" style="font-size: 24px; display:block;"></i>
                    Tôi là Ông / Bà
                </button>
            </div>
            <div class="mt-4">
                <a href="#" onclick="navigate('pricing')" style="color: var(--accent); font-weight: 500; text-decoration: none;">Xem các gói Dịch vụ</a>
            </div>
        </div>
    `,

    // ------------------------------------------
    // A2. PRICING & AUTH
    // ------------------------------------------
    pricing: `
        <div class="screen text-center" style="position: relative;">
            <button onclick="navigate('landing')" style="position: absolute; top: 10px; left: 0; background: transparent; border: none; font-size: 20px; color: var(--text-primary);"><i class="fa-solid fa-arrow-left"></i></button>
            <h2 class="mb-4" style="margin-top: 50px;">Chọn Gói Di Sản</h2>
            <div style="display: flex; flex-direction: column; gap: 16px;">
                <div class="pricing-card" style="background: white; padding: 20px; border-radius: var(--border-radius); border: 2px solid var(--accent); box-shadow: var(--card-shadow);">
                    <h3>Cơ bản</h3>
                    <p class="text-secondary mb-2">Miễn phí trải nghiệm</p>
                    <button class="btn-primary" onclick="navigate('landing')">Chọn Gói</button>
                </div>
                <div class="pricing-card" style="background: white; padding: 20px; border-radius: var(--border-radius); box-shadow: var(--card-shadow);">
                    <h3>Gia đình</h3>
                    <p class="text-secondary mb-2">500.000đ/năm - Quản lý chung</p>
                    <button class="btn-outline" onclick="navigate('landing')">Chọn Gói</button>
                </div>
                <div class="pricing-card" style="background: white; padding: 20px; border-radius: var(--border-radius); box-shadow: var(--card-shadow);">
                    <h3>Vĩnh cửu</h3>
                    <p class="text-secondary mb-2">Gói bảo tồn di sản AI trọn đời</p>
                    <button class="btn-outline" onclick="navigate('landing')">Chọn Gói</button>
                </div>
            </div>
        </div>
    `,

    // ------------------------------------------
    // B. CHẾ ĐỘ NGƯỜI LỚN TUỔI (SENIOR MODE)
    // ------------------------------------------
    senior_welcome: `
        <div class="screen" style="padding: 20px; background: #fafafa; position: relative;" onclick="closeProfileMenuIfClickedOutside(event)">
            <div class="header mb-4" style="display: flex; justify-content: space-between; align-items: center; position: relative;">
                <div>
                    <p style="margin: 0; color: var(--text-secondary); font-size: 16px;">Gia đình nhà Gấu</p>
                    <h2 style="margin: 0; font-size: 26px;">Chào bà Ngọc</h2>
                </div>
                <!-- Avatar / Menu Triggers -->
                <div style="width: 50px; height: 50px; border-radius: 50%; background: url('https://ui-avatars.com/api/?name=Ngoc&background=AC3B61&color=fff') center/cover; cursor: pointer;" onclick="toggleProfileMenu(event, 'senior')"></div>
                
                <!-- Profile Dropdown -->
                <div id="profile-menu-senior" class="profile-dropdown">
                    <div class="profile-dropdown-item" onclick="switchAccount()">
                        <i class="fa-solid fa-users"></i>
                        <span>Đổi sang Con/Cháu</span>
                    </div>
                    <div class="profile-dropdown-item" onclick="mockLogout()">
                        <i class="fa-solid fa-right-from-bracket"></i>
                        <span>Đăng xuất</span>
                    </div>
                </div>
            </div>

            <h3 class="mb-3" style="font-size: 22px; color: var(--text-primary);">Bà muốn làm gì hôm nay?</h3>
            
            <div style="display: flex; flex-direction: column; gap: 0;">
                <div class="senior-action-card" onclick="navigate('senior_record')">
                    <div class="senior-icon-wrapper" style="background: #FCE4EC; color: var(--accent);">
                        <i class="fa-solid fa-microphone"></i>
                    </div>
                    <div>
                        <h4 style="margin: 0 0 5px; font-size: 20px; color: var(--text-primary);">Kể chuyện</h4>
                        <p style="margin: 0; font-size: 15px; color: var(--text-secondary);">Ghi âm giọng nói</p>
                    </div>
                </div>

                <div class="senior-action-card" onclick="navigate('feature_coming_soon')">
                    <div class="senior-icon-wrapper" style="background: #E3F2FD; color: #2980B9;">
                        <i class="fa-solid fa-photo-film"></i>
                    </div>
                    <div>
                        <h4 style="margin: 0 0 5px; font-size: 20px; color: var(--text-primary);">Ảnh & Video</h4>
                        <p style="margin: 0; font-size: 15px; color: var(--text-secondary);">Lưu giữ khoảnh khắc</p>
                    </div>
                </div>

                <div class="senior-action-card" onclick="navigate('feature_coming_soon')">
                    <div class="senior-icon-wrapper" style="background: #FFF3E0; color: #E67E22;">
                        <i class="fa-solid fa-book-open"></i>
                    </div>
                    <div>
                        <h4 style="margin: 0 0 5px; font-size: 20px; color: var(--text-primary);">Viết Kỷ Niệm</h4>
                        <p style="margin: 0; font-size: 15px; color: var(--text-secondary);">Ghi chép tản mạn</p>
                    </div>
                </div>

                <div class="senior-action-card" onclick="navigate('senior_playlist')">
                    <div class="senior-icon-wrapper" style="background: #E8F5E9; color: #4CAF50;">
                        <i class="fa-solid fa-headphones"></i>
                    </div>
                    <div>
                        <h4 style="margin: 0 0 5px; font-size: 20px; color: var(--text-primary);">Nghe lại Ký ức</h4>
                        <p style="margin: 0; font-size: 15px; color: var(--text-secondary);">Xem các mục đã lưu</p>
                    </div>
                </div>
            </div>
        </div>
    `,

    feature_coming_soon: `
        <div class="screen text-center" style="display:flex; flex-direction:column; justify-content:center; align-items:center; position: relative;">
            <button onclick="navigate(window.selectedRole === 'senior' ? 'senior_welcome' : 'family_dashboard')" style="position: absolute; top: 15px; left: 15px; background: transparent; border: none; font-size: 20px; color: var(--text-primary); z-index: 10;"><i class="fa-solid fa-arrow-left"></i></button>
            
            <div style="width: 80px; height: 80px; border-radius: 50%; background: #E3F2FD; color: #2980B9; display: flex; justify-content: center; align-items: center; font-size: 40px; margin-bottom: 20px;">
                <i class="fa-solid fa-person-digging"></i>
            </div>
            
            <h2 class="mb-2">Đang xây dựng</h2>
            <p class="text-secondary mb-4">Tính năng này hiện đang được hoàn thiện. Vui lòng quay lại sau nhé!</p>
            
            <button class="btn-primary" onclick="navigate(window.selectedRole === 'senior' ? 'senior_welcome' : 'family_dashboard')">Quay lại</button>
        </div>
    `,

    senior_record: `
        <div class="screen senior-screen text-center" style="display:flex; flex-direction:column; justify-content:center; align-items:center; height:100%; padding-top: 60px;">
            <div class="audio-wave-container mb-4" style="display:flex; gap:8px; height: 60px; align-items: center;">
                <div class="wave" style="width:8px; height:20px; background:var(--accent); border-radius:10px; animation: soundWave 1.2s infinite ease-in-out alternate;"></div>
                <div class="wave" style="width:8px; height:40px; background:var(--accent); border-radius:10px; animation: soundWave 0.8s infinite ease-in-out alternate;"></div>
                <div class="wave" style="width:8px; height:60px; background:var(--accent); border-radius:10px; animation: soundWave 1.5s infinite ease-in-out alternate;"></div>
                <div class="wave" style="width:8px; height:30px; background:var(--accent); border-radius:10px; animation: soundWave 0.9s infinite ease-in-out alternate;"></div>
                <div class="wave" style="width:8px; height:50px; background:var(--accent); border-radius:10px; animation: soundWave 1.1s infinite ease-in-out alternate;"></div>
            </div>
            
            <p style="font-size: 20px; margin-bottom: 40px; font-weight: 500; color: var(--accent); font-style: italic;">"Bà kể chuyện thời thơ ấu của bà nhé..."</p>
            
            <div class="transcript mb-4" style="font-size: 18px; color: var(--text-secondary); height: 100px; text-align: left; padding: 20px; background: white; border-radius: var(--border-radius); width: 100%; box-shadow: inset 0 2px 4px rgba(0,0,0,0.05); overflow-y: hidden;">
                <p id="mock-transcript">Ngày xưa ấy à...</p>
            </div>
            
            <button class="record-btn-huge" onclick="navigate('senior_playlist')" style="width: 120px; height: 120px; border-radius: 50%; background: #E74C3C; color: white; display: flex; justify-content: center; align-items: center; box-shadow: 0 10px 20px rgba(231, 76, 60, 0.4); margin: 0 auto; border: 6px solid white;">
                <i class="fa-solid fa-stop" style="font-size: 40px;"></i>
            </button>
            <p class="mt-2" style="font-size:18px;">Chạm để dừng</p>
        </div>
    `,

    senior_playlist: `
        <div class="screen text-center" style="position: relative;">
            <button onclick="navigate('senior_welcome')" style="position: absolute; top: 10px; left: 0; background: transparent; border: none; font-size: 24px; color: var(--text-primary);"><i class="fa-solid fa-arrow-left"></i></button>
            <h2 class="mb-4" style="margin-top: 50px;">Ký ức của Bà</h2>
            
            <div style="display: flex; flex-direction: column; gap: 20px;">
                <div class="playlist-card" style="background: white; padding: 20px; border-radius: var(--border-radius); box-shadow: var(--card-shadow); text-align: left; display: flex; align-items: center; gap: 16px;">
                    <button style="width: 60px; height: 60px; border-radius: 50%; background: var(--accent); color: white; font-size: 24px; flex-shrink: 0;"><i class="fa-solid fa-play"></i></button>
                    <div>
                        <h3 style="margin: 0; font-size: 20px;">Sinh nhật cu Bin</h3>
                        <p style="margin: 5px 0 0; color: var(--text-secondary); font-size: 16px;">Hôm nay, 10:30 sáng</p>
                    </div>
                </div>
                
                <div class="playlist-card" style="background: white; padding: 20px; border-radius: var(--border-radius); box-shadow: var(--card-shadow); text-align: left; display: flex; align-items: center; gap: 16px;">
                    <button style="width: 60px; height: 60px; border-radius: 50%; background: var(--accent); color: white; font-size: 24px; flex-shrink: 0;"><i class="fa-solid fa-play"></i></button>
                    <div>
                        <h3 style="margin: 0; font-size: 20px;">Kể chuyện ngày lấy ông</h3>
                        <p style="margin: 5px 0 0; color: var(--text-secondary); font-size: 16px;">12/04/2026</p>
                    </div>
                </div>
            </div>
        </div>
    `,

    // ------------------------------------------
    // C. CHẾ ĐỘ GIA ĐÌNH & NGƯỜI TRẺ
    // ------------------------------------------
    family_dashboard: `
        <div class="screen" style="padding: 20px; background: #fafafa; position: relative;" onclick="closeProfileMenuIfClickedOutside(event)">
            <!-- Face ID Update Alert -->
            <div id="face-id-alert" style="background: #FFF3E0; border-left: 4px solid #E67E22; padding: 15px; border-radius: var(--border-radius-sm); margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
                <div>
                    <strong style="display: block; color: #E67E22; margin-bottom: 4px;"><i class="fa-solid fa-triangle-exclamation"></i> Cập nhật Face ID</strong>
                    <span style="font-size: 12px; color: #666;">Đã 2 tháng chưa cập nhật. Hãy quét lại để AI hoạt động chân thực nhất.</span>
                </div>
                <button class="btn-primary" style="width: auto; padding: 8px 12px; font-size: 13px; margin-left: 10px;" onclick="navigate('auth_face_id')">Quét ngay</button>
            </div>

            <div class="header mb-4" style="display: flex; justify-content: space-between; align-items: center; position: relative;">
                <div>
                    <h2 style="margin: 0;">Gia đình nhà Gấu</h2>
                    <p style="margin: 0; color: var(--text-secondary); font-size: 14px;">Xin chào, Hương</p>
                </div>
                <!-- Avatar / Menu Triggers -->
                <div style="width: 45px; height: 45px; border-radius: 50%; background: url('https://ui-avatars.com/api/?name=Huong&background=4A7043&color=fff') center/cover; cursor: pointer;" onclick="toggleProfileMenu(event, 'child')"></div>
                
                <!-- Profile Dropdown -->
                <div id="profile-menu-child" class="profile-dropdown">
                    <div class="profile-dropdown-item" onclick="switchAccount()">
                        <i class="fa-solid fa-person-cane"></i>
                        <span>Đổi sang Ông/Bà</span>
                    </div>
                    <div class="profile-dropdown-item" onclick="mockLogout()">
                        <i class="fa-solid fa-right-from-bracket"></i>
                        <span>Đăng xuất</span>
                    </div>
                </div>
            </div>

            <!-- Card Hoàn thiện di sản -->
            <div class="card mb-4" style="background: var(--accent); color: white; padding: 24px; border-radius: var(--border-radius); box-shadow: 0 10px 20px rgba(172, 59, 97, 0.3); position: relative; overflow: hidden;">
                <div style="position: absolute; top: -20px; right: -20px; width: 100px; height: 100px; background: rgba(255,255,255,0.1); border-radius: 50%;"></div>
                <h3 style="margin: 0 0 10px; font-weight: 400;">Sức khỏe di sản</h3>
                <div style="display: flex; align-items: end; gap: 10px; margin-bottom: 15px;">
                    <span style="font-size: 36px; font-weight: 700;">65%</span>
                    <span style="font-size: 14px; margin-bottom: 6px; opacity: 0.8;">hoàn thiện</span>
                </div>
                <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.2); border-radius: 3px; overflow: hidden;">
                    <div style="width: 65%; height: 100%; background: white; border-radius: 3px;"></div>
                </div>
                <p style="font-size: 13px; margin: 10px 0 0; opacity: 0.9;">Bà Ngọc vừa ghi âm 1 câu chuyện mới</p>
            </div>

            <h3 class="mb-2" style="font-size: 18px;">Truy cập nhanh</h3>
            <div class="grid-actions mb-4" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                <div class="action-card" onclick="navigate('ai_video_call')" style="background: white; padding: 20px; border-radius: var(--border-radius); text-align: center; box-shadow: var(--card-shadow); cursor: pointer; border: 2px solid var(--accent);">
                    <div style="width: 50px; height: 50px; border-radius: 50%; background: #FCE4EC; color: var(--accent); display: flex; justify-content: center; align-items: center; margin: 0 auto 10px; font-size: 20px;"><i class="fa-solid fa-video"></i></div>
                    <span style="font-weight: 500;">Gọi Video AI</span>
                </div>
                <div class="action-card" onclick="navigate('ai_chat')" style="background: white; padding: 20px; border-radius: var(--border-radius); text-align: center; box-shadow: var(--card-shadow); cursor: pointer;">
                    <div style="width: 50px; height: 50px; border-radius: 50%; background: #E8F5E9; color: var(--accent); display: flex; justify-content: center; align-items: center; margin: 0 auto 10px; font-size: 20px;"><i class="fa-brands fa-whatsapp"></i></div>
                    <span style="font-weight: 500;">Chat với Bà</span>
                </div>
                <div class="action-card" onclick="navigate('future_message')" style="background: white; padding: 20px; border-radius: var(--border-radius); text-align: center; box-shadow: var(--card-shadow); cursor: pointer;">
                    <div style="width: 50px; height: 50px; border-radius: 50%; background: #FFF3E0; color: #E67E22; display: flex; justify-content: center; align-items: center; margin: 0 auto 10px; font-size: 20px;"><i class="fa-solid fa-envelope-open-text"></i></div>
                    <span style="font-weight: 500;">Gửi TLai</span>
                </div>
                <div class="action-card" onclick="navigate('memorial_mode')" style="background: white; padding: 20px; border-radius: var(--border-radius); text-align: center; box-shadow: var(--card-shadow); cursor: pointer; border: 1px solid #ddd;">
                    <div style="width: 50px; height: 50px; border-radius: 50%; background: #F5F5F5; color: #555; display: flex; justify-content: center; align-items: center; margin: 0 auto 10px; font-size: 20px;"><i class="fa-solid fa-dove"></i></div>
                    <span style="font-weight: 500;">Tưởng niệm</span>
                </div>
            </div>
        </div>
    `,

    ai_chat: `
        <div class="screen chat-screen" style="padding: 0; display: flex; flex-direction: column; background: #EFEAE2; height: 100%;">
            <!-- Header Chat -->
            <div style="background: white; padding: 15px 20px; display: flex; align-items: center; gap: 15px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); z-index: 10;">
                <button onclick="navigate('family_dashboard')" style="background: transparent; border: none; font-size: 20px; color: var(--text-primary);"><i class="fa-solid fa-arrow-left"></i></button>
                <div style="position: relative;">
                    <div style="width: 40px; height: 40px; border-radius: 50%; background: url('https://ui-avatars.com/api/?name=Ba+Ngoc&background=4A7043&color=fff') center/cover;"></div>
                    <div style="position: absolute; bottom: 0; right: 0; width: 12px; height: 12px; background: #4CAF50; border-radius: 50%; border: 2px solid white;"></div>
                </div>
                <div style="flex-grow: 1;">
                    <h3 style="margin: 0; font-size: 16px;">AI Bà Ngoại (Ngọc)</h3>
                    <p style="margin: 0; font-size: 12px; color: var(--accent);">Luôn bên con</p>
                </div>
                <button style="background: transparent; border: none; font-size: 20px; color: var(--accent);"><i class="fa-solid fa-phone"></i></button>
            </div>

            <!-- Window Chat -->
            <div id="chat-window" style="flex-grow: 1; padding: 20px; overflow-y: auto; display: flex; flex-direction: column; gap: 15px;">
                <div style="text-align: center; margin-bottom: 10px;">
                    <span style="background: rgba(0,0,0,0.05); padding: 5px 12px; border-radius: 20px; font-size: 12px; color: #666;">Hôm nay</span>
                </div>
                
                <div style="align-self: flex-end; background: #D9FDD3; padding: 12px 16px; border-radius: 16px 16px 0 16px; box-shadow: 0 1px 2px rgba(0,0,0,0.1); max-width: 80%;">
                    <p style="margin: 0; font-size: 15px; line-height: 1.4;">Bà ơi, hôm nay con thi được 9 điểm Toán đấy!</p>
                    <span style="font-size: 10px; color: #666; float: right; margin-top: 5px;">10:24 <i class="fa-solid fa-check-double text-blue"></i></span>
                </div>

                <div class="typing-indicator" id="ai-typing" style="display: none; align-self: flex-start; background: white; padding: 12px 16px; border-radius: 16px 16px 16px 0; box-shadow: 0 1px 2px rgba(0,0,0,0.1);">
                    <div style="display: flex; gap: 4px;">
                        <div class="dot" style="width: 6px; height: 6px; background: #888; border-radius: 50%; animation: bounce 1.4s infinite ease-in-out both;"></div>
                        <div class="dot" style="width: 6px; height: 6px; background: #888; border-radius: 50%; animation: bounce 1.4s infinite ease-in-out both; animation-delay: 0.2s;"></div>
                        <div class="dot" style="width: 6px; height: 6px; background: #888; border-radius: 50%; animation: bounce 1.4s infinite ease-in-out both; animation-delay: 0.4s;"></div>
                    </div>
                </div>
            </div>

            <!-- Input Bar -->
            <div style="background: white; padding: 10px 15px; display: flex; align-items: center; gap: 10px;">
                <button style="background: transparent; border: none; font-size: 24px; color: #888;"><i class="fa-solid fa-circle-plus"></i></button>
                <div style="flex-grow: 1; background: #F0F2F5; border-radius: 24px; padding: 10px 15px; display: flex; align-items: center;">
                    <input type="text" id="chat-input" placeholder="Nhắn tin cho bà..." style="border: none; background: transparent; width: 100%; outline: none; font-size: 15px;" onkeypress="handleChatEnter(event)">
                </div>
                <button onclick="sendMockMessage()" style="background: var(--accent); color: white; border: none; width: 40px; height: 40px; border-radius: 50%; font-size: 16px; display: flex; justify-content: center; align-items: center;"><i class="fa-solid fa-paper-plane"></i></button>
            </div>
        </div>
    `,

    future_message: `
        <div class="screen" style="position: relative;">
            <button onclick="navigate('family_dashboard')" style="position: absolute; top: 15px; left: 15px; background: transparent; border: none; font-size: 20px; color: var(--text-primary); z-index: 10;"><i class="fa-solid fa-arrow-left"></i></button>
            <h2 class="text-center mb-4" style="margin-top: 50px;">Lời nhắn tương lai</h2>
            
            <div style="background: white; padding: 24px; border-radius: var(--border-radius); box-shadow: var(--card-shadow);">
                <div class="mb-3">
                    <label style="font-weight: 500; display: block; margin-bottom: 8px;">Dịp đặc biệt</label>
                    <select style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid #ddd; font-family: 'Roboto'; outline: none;">
                        <option>Sinh nhật con trai</option>
                        <option>Ngày cưới cháu nội</option>
                        <option>Khi con đỗ Đại học</option>
                        <option>Tùy chỉnh thời gian</option>
                    </select>
                </div>
                
                <div class="mb-3">
                    <label style="font-weight: 500; display: block; margin-bottom: 8px;">Lời nhắn (Video/Voice)</label>
                    <div style="border: 2px dashed #ccc; padding: 30px; text-align: center; border-radius: 8px; cursor: pointer;">
                        <i class="fa-solid fa-video mb-2" style="font-size: 32px; color: var(--accent);"></i>
                        <p style="margin:0; color: #666;">Chạm để tải lên hoặc ghi hình</p>
                    </div>
                </div>

                <div class="mb-4">
                    <label style="font-weight: 500; display: block; margin-bottom: 8px;">Ngày gửi dự kiến</label>
                    <input type="date" value="2030-05-15" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid #ddd; font-family: 'Roboto'; outline: none;">
                </div>

                <button class="btn-primary" onclick="alert('Đã mã hóa và lưu trữ an toàn trên hệ thống Blockchain/Cloud.')"><i class="fa-solid fa-lock"></i> Lưu Trữ & Bảo Mật</button>
            </div>
            
            <h3 class="mt-4 mb-2" style="font-size: 16px;">Tin nhắn đã lập lịch</h3>
            <div style="background: white; padding: 16px; border-radius: 8px; border-left: 4px solid var(--accent); box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
                <div style="display: flex; justify-content: space-between;">
                    <span style="font-weight: 500;">Tốt nghiệp ĐH của Bin</span>
                    <span style="color: #888; font-size: 12px;">Chờ 4 năm</span>
                </div>
            </div>
        </div>
    `,

    // ------------------------------------------
    // D. MEMORIAL MODE
    // ------------------------------------------
    memorial_mode: `
        <div class="screen text-center" style="position: relative; display: flex; flex-direction: column; justify-content: center; align-items: center; padding-top: 100px;">
            <button onclick="navigate('family_dashboard')" style="position: absolute; top: 15px; left: 15px; background: transparent; border: none; font-size: 20px; color: var(--memorial-text); z-index: 10;"><i class="fa-solid fa-arrow-left"></i></button>
            
            <div style="width: 150px; height: 150px; border-radius: 50%; background: url('https://images.unsplash.com/photo-1544717305-2782549b5136?w=400') center/cover; border: 4px solid #555; margin-bottom: 20px; opacity: 0.8; box-shadow: 0 0 30px rgba(0,0,0,0.5);"></div>
            
            <h1 style="font-size: 28px; margin-bottom: 5px; color: #fff;">Tưởng nhớ Bà Ngọc</h1>
            <p style="color: #aaa; margin-bottom: 40px; font-style: italic;">"Di sản tinh thần sẽ còn mãi..."</p>

            <button class="btn-outline" style="border-color: #777; color: #ddd; margin-bottom: 15px;" onclick="navigate('ai_chat')">
                <i class="fa-solid fa-comments"></i> Trò chuyện với Bà
            </button>
            <button class="btn-primary" style="background: #444; color: #ddd;" onclick="navigate('family_dashboard')">
                <i class="fa-solid fa-house"></i> Về nhà
            </button>
        </div>
    `,

    // Placeholder cho các component khác
    memory_gallery: `
        <div class="screen text-center" style="display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100%;">
            <h2 class="mb-4">Kho Ký Ức</h2>
            <p>Tính năng xem ảnh/video/audio grid.</p>
            <button class="btn-outline mt-4" style="width: auto;" onclick="navigate('family_dashboard')">Quay lại</button>
        </div>
    `
};

// Hàm điều hướng
function navigate(screenName) {
    const appContainer = document.getElementById('app');

    if (!screens[screenName]) {
        appContainer.innerHTML = screens['memory_gallery']; // fallback
        return;
    }

    // Gắn HTML
    appContainer.innerHTML = screens[screenName];
    currentScreen = screenName;

    // Xử lý Custom state (Tưởng niệm)
    if (screenName === 'memorial_mode') {
        document.body.classList.add('memorial-mode');
        document.getElementById('app').classList.add('memorial-mode');
    } else {
        document.body.classList.remove('memorial-mode');
        document.getElementById('app').classList.remove('memorial-mode');
    }

    // Logic giả lập quét Face ID
    if (screenName === 'auth_face_id') {
        setTimeout(() => {
            const status = document.getElementById('scan-status');
            const btn = document.getElementById('btn-face-success');
            if (status) {
                status.innerText = "Quét thành công! Dữ liệu đã được mã hoá an toàn.";
                status.style.color = "#4CAF50";
                status.style.animation = "none";
            }
            if (btn) btn.style.display = 'block';
        }, 2500);
    }

    // Nếu vào AI chat, scroll xuống cuối
    if (screenName === 'ai_chat') {
        setTimeout(() => {
            const chatWindow = document.getElementById('chat-window');
            if (chatWindow) chatWindow.scrollTop = chatWindow.scrollHeight;
        }, 100);
    }
}

// Logic cho Mock Chat AI
function handleChatEnter(e) {
    if (e.key === 'Enter') {
        sendMockMessage();
    }
}

function sendMockMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;

    const chatWindow = document.getElementById('chat-window');

    // 1. Thêm tin nhắn của User
    const userMsg = document.createElement('div');
    userMsg.style.cssText = 'align-self: flex-end; background: #D9FDD3; padding: 12px 16px; border-radius: 16px 16px 0 16px; box-shadow: 0 1px 2px rgba(0,0,0,0.1); max-width: 80%; animation: fadeIn 0.3s; margin-bottom: 2px;';
    userMsg.innerHTML = `<p style="margin: 0; font-size: 15px; line-height: 1.4;">${text}</p>`;
    chatWindow.appendChild(userMsg);

    input.value = '';
    chatWindow.scrollTop = chatWindow.scrollHeight;

    // 2. Hiển thị bot typing delay
    const typingIndicator = document.getElementById('ai-typing');
    chatWindow.appendChild(typingIndicator); // move to bottom
    typingIndicator.style.display = 'block';
    chatWindow.scrollTop = chatWindow.scrollHeight;

    // 3. Fake AI Response sau 2 giây
    setTimeout(() => {
        typingIndicator.style.display = 'none';

        const aiMsg = document.createElement('div');
        aiMsg.style.cssText = 'align-self: flex-start; background: white; padding: 12px 16px; border-radius: 16px 16px 16px 0; box-shadow: 0 1px 2px rgba(0,0,0,0.1); max-width: 80%; animation: fadeIn 0.3s; margin-bottom: 10px;';
        aiMsg.innerHTML = `<p style="margin: 0; font-size: 15px; line-height: 1.4;">Cháu giỏi quá! Bà rất tự hào về cháu đấy. Nhớ ăn uống đầy đủ giữ gìn sức khỏe nhé con...</p>`;

        chatWindow.insertBefore(aiMsg, typingIndicator);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }, 2000);
}

// Logic Xác Thực (Mock)
window.selectedRole = 'child'; // Mặc định
let biometricFailCount = 0;

function mockLogin() {
    localStorage.setItem('hasAccount', 'true');
    localStorage.setItem('userRole', window.selectedRole);
    if (window.selectedRole === 'senior') {
        navigate('senior_welcome');
    } else {
        navigate('family_dashboard');
    }
}

function mockLogout() {
    localStorage.removeItem('hasAccount');
    localStorage.removeItem('userRole');
    navigate('auth_main');
}

function handleBiometricScan() {
    const status = document.getElementById('biometric-status');
    const scanner = document.getElementById('biometric-scanner');
    const laser = document.getElementById('biometric-laser');
    
    if (!status) return;

    // Hiển thị laser quét
    laser.style.display = 'block';
    status.innerText = "Đang phân tích sinh trắc học...";
    status.style.color = "var(--accent)";

    setTimeout(() => {
        laser.style.display = 'none';
        biometricFailCount++;

        if (biometricFailCount >= 3) {
            status.innerText = "Sai 3 lần. Vui lòng nhập mật khẩu.";
            status.style.color = "#ff3b30";
            scanner.classList.add('shake');
            setTimeout(() => {
                scanner.classList.remove('shake');
                biometricFailCount = 0;
                navigate('auth_main');
            }, 1500);
        } else {
            status.innerText = `Không nhận diện được khuôn mặt/vân tay. Còn ${3 - biometricFailCount} lần thử.`;
            status.style.color = "#ff3b30";
            scanner.classList.add('shake');
            setTimeout(() => {
                scanner.classList.remove('shake');
            }, 400);
        }
    }, 1200); // Giả lập quét 1.2 giây
}

function toggleProfileMenu(e, type) {
    if (e) e.stopPropagation();
    const menu = document.getElementById('profile-menu-' + type);
    if (menu) {
        menu.classList.toggle('show');
    }
}

function closeProfileMenuIfClickedOutside(e) {
    const menus = document.querySelectorAll('.profile-dropdown.show');
    menus.forEach(menu => {
        menu.classList.remove('show');
    });
}

function switchAccount() {
    window.selectedRole = (window.selectedRole === 'child') ? 'senior' : 'child';
    mockLogin();
}

// Khởi chạy ban đầu
document.addEventListener("DOMContentLoaded", () => {
    const hasAccount = localStorage.getItem('hasAccount');
    if (hasAccount === 'true') {
        // Gắn role từ localStorage nếu có
        window.selectedRole = localStorage.getItem('userRole') || 'child';
        navigate('auth_biometric');
    } else {
        navigate('auth_main');
    }
});

