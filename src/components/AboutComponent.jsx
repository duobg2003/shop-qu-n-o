import React from 'react'

const AboutComponent = () => {
  return (
    <div>
      <div className="slider-area ">
        <div className="single-slider slider-height2 d-flex align-items-center">
          <div className="container">
            <div className="row">
              <div className="col-xl-12">
                <div className="hero-cap text-center">
                  <h2>Về Chúng Tôi</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Hero Area End*/}
      {/* About Details Start */}
      <div className="about-details section-padding30">
        <div className="container">
          <div className="row">
            <div className="offset-xl-1 col-lg-8">
              <div className="about-details-cap mb-50">
                <h4>Sứ Mệnh Của Chúng Tôi</h4>
                <p>Consectetur adipiscing elit, làm việc tạm thời do eiusmod để giảm bớt lao động và đau đớn. Quis ipsum suspendisces gravida. Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan lacus. Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan lacus.</p>
                <p>Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan lacus. Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan.</p>
              </div>
              <div className="about-details-cap mb-50">
                <h4>Tầm Nhìn Của Chúng Tôi</h4>
                <p>Consectetur adipiscing elit, làm việc tạm thời do eiusmod để giảm bớt lao động và đau đớn. Quis ipsum suspendisces gravida. Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan lacus. Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan lacus.</p>
                <p>Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan lacus. Risus commodo viverra sebfd dho eiusmod tempor maecenas accumsan.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* About Details End */}
      {/*? Video Area Start */}
      <div className="video-area mb-100">
        <div className="container-fluid">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="video-wrap">
                <div className="play-btn">
                  <a className="popup-video" href="https://www.youtube.com/watch?v=KMc6DyEJp04">
                    <i className="fas fa-play" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          {/* Arrow */}
          <div className="thumb-content-box">
            <div className="thumb-content">
              <h3>Video Tiếp Theo</h3>
              <a href="#">
                <i className="flaticon-arrow" />
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* Video Area End */}
      {/*? Shop Method Start*/}
      <div className="shop-method-area">
        <div className="container">
          <div className="method-wrapper">
            <div className="row d-flex justify-content-between">
              <div className="col-xl-4 col-lg-4 col-md-6">
                <div className="single-method mb-40">
                  <i className="ti-package" />
                  <h6>Phương Thức Giao Hàng Miễn Phí</h6>
                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
                </div>
              </div>
              <div className="col-xl-4 col-lg-4 col-md-6">
                <div className="single-method mb-40">
                  <i className="ti-unlock" />
                  <h6>Hệ Thống Thanh Toán An Toàn</h6>
                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
                </div>
              </div>
              <div className="col-xl-4 col-lg-4 col-md-6">
                <div className="single-method mb-40">
                  <i className="ti-reload" />
                  <h6>Hệ Thống Hoàn Trả Dễ Dàng</h6>
                  <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Shop Method End*/}
    </div>
  )
}

export default AboutComponent
