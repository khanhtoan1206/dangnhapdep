// Đảm bảo mã jQuery chỉ chạy sau khi DOM đã được tải hoàn toàn
$(document).ready(function() {
    
    // --- 1. Xử lý Chuyển đổi Form ---
    const $container = $('#container');
    const $signUpButton = $('#signUp');
    const $signInButton = $('#signIn');
    const $registerLink = $('#register-link');
    
    // Nút ĐĂNG KÝ (từ overlay)
    $signUpButton.on('click', function() {
        $container.addClass('right-panel-active');
    });

    // Nút ĐĂNG NHẬP (từ overlay)
    $signInButton.on('click', function() {
        $container.removeClass('right-panel-active');
    });

    // Liên kết "Đăng ký" (ở Form Đăng nhập)
    $registerLink.on('click', function(e) {
        e.preventDefault(); 
        $container.addClass('right-panel-active');
    });

    // --- 2. Hàm xử lý Hiện/Ẩn Mật khẩu chung ---
    
    /**
     * Hàm đính kèm logic hiện/ẩn mật khẩu cho một cặp input/icon cụ thể
     * @param {jQuery} $toggleButton - Icon con mắt (toggleSignUpPassword / toggleSignInPassword)
     * @param {jQuery} $passwordInput - Trường input mật khẩu (signUpPassword / signInPassword)
     */
    function handlePasswordToggle($toggleButton, $passwordInput) {
        $toggleButton.on('click', function() {
            // Lấy thuộc tính 'type' hiện tại
            const currentType = $passwordInput.attr('type');
            
            // Thay đổi thuộc tính type
            const newType = currentType === 'password' ? 'text' : 'password';
            $passwordInput.attr('type', newType);
            
            // Thay đổi icon (fa-eye <-> fa-eye-slash)
            $(this).toggleClass('fa-eye fa-eye-slash');
        });
    }

    // --- Áp dụng cho form ĐĂNG NHẬP ---
    const $signInPasswordInput = $('#signInPassword');
    const $toggleSignInButton = $('#toggleSignInPassword');
    handlePasswordToggle($toggleSignInButton, $signInPasswordInput);

    // --- Áp dụng cho form ĐĂNG KÝ ---
    const $signUpPasswordInput = $('#signUpPassword');
    const $toggleSignUpButton = $('#toggleSignUpPassword');
    handlePasswordToggle($toggleSignUpButton, $signUpPasswordInput);

});