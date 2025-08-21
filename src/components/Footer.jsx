import React from 'react'

const Footer = () => {
  return (
    <div className="footer-area footer-padding">
      <div className="container">
        <div className="row d-flex justify-content-between">
          <div className="col-xl-3 col-lg-3 col-md-5 col-sm-6">
            <div className="single-footer-caption mb-50">
              <div className="single-footer-caption mb-30">
                <div className="footer-logo">
                  <a href="index.html"><img src="assets/img/logo/logo2_footer.png" alt /></a>
                </div>
                <div className="footer-tittle">
                  <div className="footer-pera">
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-2 col-lg-3 col-md-3 col-sm-5">
            <div className="single-footer-caption mb-50">
              <div className="footer-tittle">
                <h4>Liên kết nhanh</h4>
                <ul>
                  <li><a href="#">Giới thiệu</a></li>
                  <li><a href="#">Ưu đãi & Giảm giá</a></li>
                  <li><a href="#">Nhận mã giảm giá</a></li>
                  <li><a href="#">Liên hệ</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-3 col-md-4 col-sm-7">
            <div className="single-footer-caption mb-50">
              <div className="footer-tittle">
                <h4>Sản phẩm mới</h4>
                <ul>
                  <li><a href="#">Quần áo nữ</a></li>
                  <li><a href="#">Phụ kiện thời trang</a></li>
                  <li><a href="#">Phụ kiện nam</a></li>
                  <li><a href="#">Đồ chơi cao su</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-xl-3 col-lg-3 col-md-5 col-sm-7">
            <div className="single-footer-caption mb-50">
              <div className="footer-tittle">
                <h4>Hỗ trợ</h4>
                <ul>
                  <li><a href="#">Câu hỏi thường gặp</a></li>
                  <li><a href="#">Điều khoản & Điều kiện</a></li>
                  <li><a href="#">Chính sách bảo mật</a></li>
                  <li><a href="#">Báo cáo vấn đề thanh toán</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="row align-items-center">
          <div className="col-xl-7 col-lg-8 col-md-7">
            <div className="footer-copy-right">
              <p>
                Bản quyền © Tất cả các quyền được bảo lưu | Mẫu này được thực hiện với <i className="fa fa-heart" aria-hidden="true" /> bởi <a href="https://colorlib.com" target="_blank">Colorlib</a>
              </p>
            </div>
          </div>
          <div className="col-xl-5 col-lg-4 col-md-5">
            <div className="footer-copy-right f-right">
              <div className="footer-social">
                <a href="#"><i className="fab fa-twitter" /></a>
                <a href="https://www.facebook.com/sai4ull"><i className="fab fa-facebook-f" /></a>
                <a href="#"><i className="fab fa-behance" /></a>
                <a href="#"><i className="fas fa-globe" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer;
