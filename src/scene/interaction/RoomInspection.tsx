import { useLanguage } from '../../i18n/language';
import { ButtonLink } from '../../components/ui/ButtonLink';
import { libraryBook, libraryBooks, type LibraryBookId } from '../config/libraryBooks';
import { hotspots, panels, type HotspotId } from './hotspots';
import styles from './RoomInspection.module.scss';
import { menuTitles } from '../../data/library/config';

// 可读标题与入口留在 HTML 层，空间保持可拖拽；不会用全屏弹窗遮住物件。
export function RoomInspection({
  id,
  book,
  onActivate,
  onExit,
  onReturn,
}: {
  id: HotspotId;
  book: LibraryBookId | null;
  onActivate: (id: HotspotId) => void;
  onExit: () => void;
  onReturn: () => void;
}) {
  const { t, locale } = useLanguage();
  const hotspot = hotspots[id];
  const content = panels[hotspot.action.panel];
  const shelf = id === 'bookshelf';
  const volume = book ? libraryBook(book) : null;
  return (
    <div
      className={styles.inspection}
      role="region"
      aria-label={`${t('正在探索：')}${shelf ? 'Shopify Library' : t(content.title)}`}
    >
      <header className={styles.heading}>
        <div>
          <span className={styles.eyebrow}>{shelf ? 'THE SHOPIFY SHELF' : content.eyebrow}</span>
          <h2 aria-live="polite">{shelf ? 'Shopify Library' : t(content.title)}</h2>
          <p>
            {shelf
              ? t('点击书本，抽出翻阅 · 拖动仍可环绕观察')
              : t('拖动查看物件细节，或继续浏览相关内容')}
          </p>
        </div>
        <button type="button" className={styles.exit} onClick={onExit}>
          {t('返回全景')} <span aria-hidden="true">↙</span>
        </button>
      </header>
      <div className={styles.reading}>
        {shelf ? (
          <>
            <div role="group" aria-label={t('选择资源书')} className={styles.books}>
              {libraryBooks.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={book === item.id}
                  onClick={() => onActivate(item.hotspot)}
                >
                  <span aria-hidden="true">0{index + 1}</span>
                  {item.title}
                </button>
              ))}
            </div>
            <div className={styles.description} aria-live="polite">
              <h3>{volume ? `${volume.title} · ${t(volume.subtitle)}` : t('从书架上选一本书')}</h3>
              <p>
                {volume
                  ? t(volume.description)
                  : t(
                      '四本分类书分别收纳组件、区块、代码片段和文档。可以直接点击三维书本，也可以用分类按钮选择。',
                    )}
              </p>
              <div className={styles.links}>
                {book && (
                  <ButtonLink to={`/library/${book}`}>
                    {locale === 'en' ? 'Open' : '打开'} {menuTitles[book][locale]}
                  </ButtonLink>
                )}
                {volume && (
                  <button type="button" onClick={onReturn}>
                    {t('合上书本，放回书架')}{' '}
                  </button>
                )}
                <ButtonLink to="/library" variant="outline">
                  {t('浏览资源库页面')}{' '}
                </ButtonLink>
              </div>
            </div>
          </>
        ) : (
          <div className={styles.description}>
            <p>{t(content.description)}</p>
            {'path' in content && content.path && (
              <ButtonLink to={content.path} variant="outline">
                {t(content.linkLabel ?? '')}
              </ButtonLink>
            )}
            {id === 'window-environment' && <p>{t('时间与天气控制尚未开放')}</p>}
          </div>
        )}
      </div>
    </div>
  );
}
