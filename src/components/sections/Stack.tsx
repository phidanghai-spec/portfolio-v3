import { useLanguage } from '../../i18n/LanguageProvider';
import { stackItems } from '../../content/site';
import { SectionHeading } from '../ui/SectionHeading';
import { SphereCarousel } from '../ui/SphereCarousel';

export function Stack() {
  const { lang } = useLanguage();

  return (
    <section id="stack" data-theme="white" className="section-glow-top scroll-mt-14 py-20 md:py-24">
      <div className="shell">
        <SectionHeading
          eyebrow={lang === 'vi' ? 'Ngăn xếp công nghệ' : 'Tech Stack'}
          title={lang === 'vi' ? 'Công cụ thực chiến' : 'Core engineering stack'}
        >
          {lang === 'vi'
            ? 'Kéo để xoay quả cầu 3D hoặc chọn từng thẻ để xem chi tiết nền tảng triển khai trong các dự án.'
            : 'Drag to spin the 3D sphere or select any card to inspect the technologies powering my shipped systems.'}
        </SectionHeading>

        <div className="mt-8">
          <SphereCarousel
            items={stackItems}
            stageClassName="h-[340px] sm:h-[420px] md:h-[460px]"
            ariaLabel={lang === 'vi' ? 'Danh sách công nghệ 3D' : '3D Technology Stack Carousel'}
            previousLabel={lang === 'vi' ? 'Trước' : 'Previous'}
            nextLabel={lang === 'vi' ? 'Tiếp' : 'Next'}
          />
        </div>
      </div>
    </section>
  );
}
