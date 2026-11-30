/**
 * S00 — Stories carousel (.stories-section), 14 unique stories.
 * Swiper SLD-02 with prev/next controllers (reference DOM).
 */

import { homepage } from "@/data/homepage";
import SwiperSlider from "@/components/common/SwiperSlider";
import { sliderConfigs } from "@/config/sliders";

export default function StoriesCarousel() {
  return (
    <div id="component-STAiO1bzyx" className="container">
      <div className="stories-container mb-sm-3 mb-3 mt-4">
        <div className="row pt-2">
          <div className="col-12 mb-sm-2 mb-0">
            <div className="stories-section">
              <div className="swiper-slider-controller swiper-rtl">
                <div className="swiper-button-prev swiper-button-prev-STAiO1bzyx" role="button" aria-label="اسلاید قبلی" tabIndex={0} />
                <div className="swiper-button-next swiper-button-next-STAiO1bzyx" role="button" aria-label="اسلاید بعدی" tabIndex={0} />
              </div>
              <SwiperSlider
                config={sliderConfigs.stories}
                className="swiper-stories-slider swiper-stories-slider-STAiO1bzyx"
                prevEl=".swiper-button-prev-STAiO1bzyx"
                nextEl=".swiper-button-next-STAiO1bzyx"
              >
                {homepage.stories.map((story) => (
                  <div className="swiper-slide" key={story.text}>
                    <div className="story-ring d-flex flex-column align-items-center clickable">
                      <div className="story-cover story-ring shadow-primary mb-2">
                        <div>
                          <img src={story.image} alt={story.text} loading="lazy" />
                        </div>
                      </div>
                      <span className="story-title text-ellipsis lts-05">{story.text}</span>
                    </div>
                  </div>
                ))}
              </SwiperSlider>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
