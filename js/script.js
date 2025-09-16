    document.addEventListener('DOMContentLoaded', function() {
      // Hiển thị progress bars với hiệu ứng
      document.querySelectorAll('.progress-bar').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
          bar.style.width = width;
        }, 500);
      });

      // Xử lý chuyển đổi giữa các trang
      const navLinks = document.querySelectorAll('.nav a');
      const pages = document.querySelectorAll('.page-content');
      
      navLinks.forEach(link => {
        if (link.getAttribute('data-page')) {
          link.addEventListener('click', function() {
            const targetPage = this.getAttribute('data-page');
            
            // Cập nhật trạng thái active
            document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
            this.classList.add('active');
            
            // Ẩn tất cả các trang
            pages.forEach(page => page.classList.remove('active'));
            
            // Hiển thị trang được chọn
            document.getElementById(targetPage).classList.add('active');
            
            // Đóng sidebar trên mobile
            closeSidebar();
          });
        }
      });

      // Xử lý form liên hệ
      const contactForm = document.getElementById('contactForm');
      const alertSuccess = document.getElementById('alert-success');
      const alertError = document.getElementById('alert-error');
      
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Ẩn thông báo cũ
        alertSuccess.style.display = 'none';
        alertError.style.display = 'none';
        
        // Lấy dữ liệu từ form
        const formData = {
          name: document.getElementById('name').value,
          email: document.getElementById('email').value,
          subject: document.getElementById('subject').value,
          message: document.getElementById('message').value
        };
        
        // Gửi email sử dụng EmailJS
        emailjs.send('service_qn1gjtt', 'template_wn0vzqz', formData)
          .then(function(response) {
            console.log('SUCCESS!', response.status, response.text);
            // Hiển thị thông báo thành công
            alertSuccess.style.display = 'block';
            // Reset form
            contactForm.reset();
          }, function(error) {
            console.log('FAILED...', error);
            // Hiển thị thông báo lỗi
            alertError.style.display = 'block';
          });
      });

      // Xử lý mở/đóng sidebar trên mobile
      const menuToggle = document.querySelector('.menu-toggle');
      const sidebar = document.querySelector('.sidebar');
      const overlay = document.querySelector('.sidebar-overlay');
      
      function openSidebar() {
        sidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Ngăn cuộn body khi sidebar mở
      }
      
      function closeSidebar() {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = ''; // Cho phép cuộn body khi sidebar đóng
      }
      
      menuToggle.addEventListener('click', openSidebar);
      overlay.addEventListener('click', closeSidebar);
      
      // Đóng sidebar khi click vào link trong sidebar
      const sidebarLinks = document.querySelectorAll('.sidebar a');
      sidebarLinks.forEach(link => {
        link.addEventListener('click', closeSidebar);
      });
    });
