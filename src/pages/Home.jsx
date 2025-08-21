import React from 'react'
import { Link } from 'react-router-dom';
import ProductAllCompoment from '../components/ProductAllCompoment';

const Home = () => {
    return (

        <div>
            {/*? Preloader Start */}
            {/* <div id="preloader-active">
                <div className="preloader d-flex align-items-center justify-content-center">
                    <div className="preloader-inner position-relative">
                        <div className="preloader-circle" />
                        <div className="preloader-img pere-text">
                            <img src="assets/img/logo/logo.png" alt />
                        </div>
                    </div>
                </div>
            </div> */}
            {/* Preloader Start */}
            <header>
                {/* Header Start */}
                <div className="header-area">
                    <div className="main-header header-sticky">
                
                    </div>
                </div>
                {/* Header End */}
            </header>
            <main>
                {/*? slider Area Start */}
                <div className="slider-area ">
                    <div className="slider-active">
                        {/* Single Slider */}
                        <div className="single-slider slider-height d-flex align-items-center slide-bg">
                            <div className="container">
                                <div className="row justify-content-between align-items-center">
                                    <div className="col-xl-8 col-lg-8 col-md-8 col-sm-8">
                                        <div className="hero__caption">
                                            <h1 data-animation="fadeInLeft" data-delay=".4s" data-duration="2000ms">Phong cách mới  Chất riêng bạn</h1>
                                            {/* <p data-animation="fadeInLeft" data-delay=".7s" data-duration="2000ms">Để đạt được lợi ích tối thiểu, ai đó đã thực hiện một số công việc mà không có sự cho phép, ngoại trừ việc được hưởng lợi từ sự tiện lợi này là gây ra tổn hại.</p> */}
                                            {/* Hero-btn */}
                                            <div className="hero__btn" data-animation="fadeInLeft" data-delay=".8s" data-duration="2000ms">
                                                <Link to="shop" className="btn hero-btn">Mua ngay</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-xl-3 col-lg-3 col-md-4 col-sm-4 d-none d-sm-block">
                                        <div className="hero__img" data-animation="bounceIn" data-delay=".4s" style={{ transform: "translateX(-100px)" }}
                                        >
                                            <img src="assets/img/hero/watch.png" alt className=" heartbeat" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                    </div>
                </div>
                {/* slider Area End*/}
                {/* ? New Product Start */}

                {/*  New Product End */}
                {/*? Gallery Area Start */}
                <div className="gallery-area">
                    <div className="container-fluid p-0 fix">
                        <div className="row">
                            <div className="col-xl-6 col-lg-4 col-md-6 col-sm-6">
                                <div className="single-gallery mb-30">
                                    <div className="gallery-img big-img" style={{ backgroundImage: 'url(assets/img/gallery/gallery1.png)' }} />
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-md-6 col-sm-6">
                                <div className="single-gallery mb-30">
                                    <div className="gallery-img big-img" style={{ backgroundImage: 'url(assets/img/gallery/gallery2.png)' }} />
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-4 col-md-12">
                                <div className="row">
                                    <div className="col-xl-12 col-lg-12 col-md-6 col-sm-6">
                                        <div className="single-gallery mb-30">
                                            <div className="gallery-img small-img" style={{ backgroundImage: 'url(assets/img/gallery/gallery3.png)' }} />
                                        </div>
                                    </div>
                                    <div className="col-xl-12 col-lg-12  col-md-6 col-sm-6">
                                        <div className="single-gallery mb-30">
                                            <div className="gallery-img small-img" style={{ backgroundImage: 'url(assets/img/gallery/gallery4.png)' }} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Gallery Area End */}
                {/*? Popular Items Start */}
                <ProductAllCompoment />
                {/* Popular Items End */}
                {/*? Video Area Start */}
                <div className="video-area">
                    <div className="container-fluid">
                        <div className="row align-items-center">
                            <div className="col-lg-12">
                                <div className="video-wrap">
                                    <div className="play-btn "><a className="popup-video" href="https://www.youtube.com/watch?v=KMc6DyEJp04"><i className="fas fa-play" /></a></div>
                                </div>
                            </div>
                        </div>
                        {/* Arrow */}
                        <div className="thumb-content-box">
                            <div className="thumb-content">
                                <h3>Video tiếp theo
                                </h3>
                                <a href="#"> <i className="flaticon-arrow" /></a>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Video Area End */}
                {/*? Watch Choice  Start*/}
                <div className="watch-area section-padding30">
                    <div className="container">
                        <div className="row align-items-center justify-content-between padding-130">
                            <div className="col-lg-5 col-md-6">
                                <div className="watch-details mb-40">
                                    <h2>Đồng hồ lựa chọn
                                    </h2>
                                    <p>Để đạt được lợi ích tối thiểu, ai đó đã thực hiện một số công việc mà không có sự cho phép, ngoại trừ việc được hưởng lợi từ sự tiện lợi. Họ đã gây ra nỗi đau trong việc chịu trách nhiệm về những điều mà họ muốn.</p>
                                    <a href="shop.html" className="btn">Hiển thị đồng hồ
                                    </a>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-6 col-sm-10">
                                <div className="choice-watch-img mb-40">
                                    <img src="assets/img/gallery/choce_watch1.png" alt />
                                </div>
                            </div>
                        </div>
                        <div className="row align-items-center justify-content-between">
                            <div className="col-lg-6 col-md-6 col-sm-10">
                                <div className="choice-watch-img mb-40">
                                    <img src="assets/img/gallery/choce_watch2.png" alt />
                                </div>
                            </div>
                            <div className="col-lg-5 col-md-6">
                                <div className="watch-details mb-40">
                                    <h2>Đồng hồ lựa chọn
                                    </h2>
                                    <p>Để tránh bất kỳ sự phiền toái nào, tôi không muốn tham gia vào các hoạt động lao động ngoại trừ việc yêu cầu một số lượng nhỏ từ đó có thể mang lại lợi ích thoải mái. Tôi cũng không muốn phải chịu bất kỳ sự tổn thương nào, dù là tinh thần hay vật chất, khi tham gia vào các hoạt động đó.</p>
                                    <a href="shop.html" className="btn">Hiển thị đồng hồ</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Watch Choice  End*/}
                {/*? Shop Method Start*/}
                <div className="shop-method-area">
                    <div className="container">
                        <div className="method-wrapper">
                            <div className="row d-flex justify-content-between">
                                <div className="col-xl-4 col-lg-4 col-md-6">
                                    <div className="single-method mb-40">
                                        <i className="ti-package" />
                                        <h6>Phương thức vận chuyển miễn phí</h6>
                                        <p>aorem ixpsacdolor sit ameasecur adipisicing elitsf edasd.</p>
                                    </div>
                                </div>
                                <div className="col-xl-4 col-lg-4 col-md-6">
                                    <div className="single-method mb-40">
                                        <i className="ti-unlock" />
                                        <h6>Hệ thống thanh toán an toàn
                                        </h6>
                                        <p>aorem ixpsacdolor sit ameasecur adipisicing elitsf edasd.</p>
                                    </div>
                                </div>
                                <div className="col-xl-4 col-lg-4 col-md-6">
                                    <div className="single-method mb-40">
                                        <i className="ti-reload" />
                                        <h6>Hệ thống thanh toán an toàn
                                        </h6>
                                        <p>aorem ixpsacdolor sit ameasecur adipisicing elitsf edasd.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Shop Method End*/}
            </main>
            <footer>
                {/* Footer Start*/}
                {/* <div className="footer-area footer-padding">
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
                                                <p>Asorem ipsum adipolor sdit amet, consectetur adipisicing elitcf sed do eiusmod tem.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-2 col-lg-3 col-md-3 col-sm-5">
                                <div className="single-footer-caption mb-50">
                                    <div className="footer-tittle">
                                        <h4>Quick Links</h4>
                                        <ul>
                                            <li><a href="#">About</a></li>
                                            <li><a href="#"> Offers &amp; Discounts</a></li>
                                            <li><a href="#"> Get Coupon</a></li>
                                            <li><a href="#">  Contact Us</a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-3 col-md-4 col-sm-7">
                                <div className="single-footer-caption mb-50">
                                    <div className="footer-tittle">
                                        <h4>New Products</h4>
                                        <ul>
                                            <li><a href="#">Woman Cloth</a></li>
                                            <li><a href="#">Fashion Accessories</a></li>
                                            <li><a href="#"> Man Accessories</a></li>
                                            <li><a href="#"> Rubber made Toys</a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-3 col-lg-3 col-md-5 col-sm-7">
                                <div className="single-footer-caption mb-50">
                                    <div className="footer-tittle">
                                        <h4>Support</h4>
                                        <ul>
                                            <li><a href="#">Frequently Asked Questions</a></li>
                                            <li><a href="#">Terms &amp; Conditions</a></li>
                                            <li><a href="#">Privacy Policy</a></li>
                                            <li><a href="#">Report a Payment Issue</a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row align-items-center">
                            <div className="col-xl-7 col-lg-8 col-md-7">
                                <div className="footer-copy-right">
                                    <p>
                                        Copyright © All rights reserved | This template is made with <i className="fa fa-heart" aria-hidden="true" /> by <a href="https://colorlib.com" target="_blank">Colorlib</a>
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
                </div> */}
                {/* Footer End*/}
            </footer>
            {/*? Search model Begin */}
            <div className="search-model-box">
                <div className="h-100 d-flex align-items-center justify-content-center">
                    <div className="search-close-btn">+</div>
                    <form className="search-model-form">
                        <input type="text" id="search-input" placeholder="Searching key....." />
                    </form>
                </div>
            </div>

        </div>



    )
}

export default Home;

