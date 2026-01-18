window.addEventListener('load', function() {
    const loadingProgress = document.getElementById('loading-progress');
    const loadingText = document.getElementById('loading-text');
    const welcomeScreen = document.getElementById('welcome-screen');
    const loginContainer = document.getElementById('login-container');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += 1;
        loadingProgress.style.width = progress + '%';
        loadingText.textContent = 'Loading... ' + progress + '%';
        
        if (progress >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                welcomeScreen.classList.add('hidden');
                loginContainer.classList.remove('hidden');
            }, 500);
        }
    }, 50);
});

document.getElementById('togglePassword').addEventListener('click', function() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.getElementById('togglePassword');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleBtn.textContent = '👁️';
    }
});

document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const user = document.getElementById('user').value.trim().toLowerCase();
    const password = document.getElementById('password').value.trim().toLowerCase();

    const correctUser = 'member of class 8.11';
    const correctPassword = 'class 8.11 is the best';

    if (user === correctUser && password === correctPassword) {
        window.location.href = 'https://sites.google.com/view/private-private-8-1-1-classweb';
    } else {
        document.getElementById('error').textContent = 'Login gagal. Periksa kembali kredensial Anda.';
    }
});
