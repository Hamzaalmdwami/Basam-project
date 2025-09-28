
$(function(){
  // Toastr config (Toast Notification requirement)
  toastr.options = { "positionClass": "toast-bottom-left", "timeOut": 2000 };

  // Contact form
  if($('#contactForm').length){
    $('#contactForm').on('submit', function(e){
      e.preventDefault();
      toastr.success('تم إرسال رسالتك بنجاح');
      this.reset();
    });
  }

  // Login form with jQuery Validate (Validation requirement)
  if($('#loginForm').length){
    $('#loginForm').validate({
      messages:{
        email:'أدخل بريداً صحيحاً',
        password:'كلمة المرور مطلوبة (6 أحرف على الأقل)'
      },
      submitHandler:function(form){
        toastr.success('تم تسجيل الدخول بنجاح');
        form.reset();
        return false;
      }
    });
  }

  // Signup form validation + confirm password rule
  if($('#signupForm').length){
    $('#signupForm').validate({
      rules:{
        confirm_password:{ equalTo:'[name="password"]' }
      },
      messages:{
        fullname:'أدخل اسمك كاملاً',
        email:'أدخل بريداً صحيحاً',
        password:'6 أحرف على الأقل',
        confirm_password:'تطابق كلمة المرور'
      },
      submitHandler:function(form){
        toastr.success('تم إنشاء الحساب بنجاح');
        form.reset();
        return false;
      }
    });
  }

  // Ajax-loaded Modals (2 different modals)
  const modalEl = document.getElementById('ajaxModal');
  if(modalEl){
    $(document).on('click', '[data-ajax-modal]', function(){
      const type = $(this).data('ajax-modal');
      const map = { offer: '../partials/offer.html', testdrive: '../partials/testdrive.html' };
      const url = map[type] || map.offer;
      $('#ajaxModal .modal-title').text('جارِ التحميل...');
      $('#ajaxModal .modal-body').html('<div class="p-3 text-center">...</div>');
      $('#ajaxModal').modal('show');
      // Load via Ajax
      $('#ajaxModal .modal-body').load(url, function(){
        $('#ajaxModal .modal-title').text(type==='offer' ? 'العرض الخاص' : 'تجربة القيادة');
      });
    });
  }
});
