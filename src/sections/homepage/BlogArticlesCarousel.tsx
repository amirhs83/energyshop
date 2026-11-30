/**
 * S15 — Blog articles carousel (.blog-article-image-box-container,
 * «مقالات تصادفی») — 12 slides, 4 per view, external pagination bullets.
 * Card: center-crop image + article--footer (title, author avatar/name,
 * date) + category badge.
 */

import { homepage } from "@/data/homepage";
import SwiperSlider from "@/components/common/SwiperSlider";
import { sliderConfigs } from "@/config/sliders";

export default function BlogArticlesCarousel() {
  const { headerTitle, moreHref, articles } = homepage.blog;
  return (
    <div className="container blog-article-image-box-container" style={{ marginTop: 20, marginBottom: 20 }}>
      <div className="blog-article-image-box--header d-flex align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center">
          <div className="title">{headerTitle}</div>
          <a className="more text-white bg-secondary badge shadow-secondary el-center fs-9" href={moreHref ?? "#"}>
            بیشتر <i className="ri-arrow-left-s-line ms-1" />
          </a>
        </div>
        <div className="swiper-paginations swiper-pagination-819899 swiper-pagination-clickable swiper-pagination-bullets swiper-pagination-horizontal" />
      </div>
      <div className="article-slider">
        <SwiperSlider
          config={sliderConfigs.blog}
          className="swiper swiper-normal-article-slider-819899"
          paginationEl=".swiper-pagination-819899"
        >
          {articles.map((article) => (
            <div className="swiper-slide" key={`${article.title}-${article.href}`}>
              <div className="card article-image shadow-1">
                {article.image ? (
                  <img
                    className="article-image--center-crop"
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                  />
                ) : null}
                <a className="article-link" href={article.href ?? "#"} aria-label={article.title} />
                <div className="article--footer">
                  <h3 className="article-title mb-2">
                    <a className="link" href={article.href ?? "#"}>
                      {article.title}
                    </a>
                  </h3>
                  <ul className="article-meta">
                    <li>
                      {article.authorAvatar ? (
                        <img
                          src={article.authorAvatar}
                          alt={article.authorName ?? ""}
                          className="article--meta-avatar shadow-1 me-2"
                          height={32}
                          width={32}
                          loading="lazy"
                        />
                      ) : null}
                      <a className="article--meta-username lts-05" href={article.authorHref ?? "#"}>
                        {article.authorName}
                      </a>
                    </li>
                    <li className="divider" />
                    <li>
                      <span className="date">{article.date}</span>
                    </li>
                  </ul>
                </div>
                {article.categoryText ? (
                  <span className="category-badge">
                    <a className="link text-white" href={article.categoryHref ?? "#"}>
                      {article.categoryText}
                    </a>
                  </span>
                ) : null}
              </div>
            </div>
          ))}
        </SwiperSlider>
      </div>
    </div>
  );
}
