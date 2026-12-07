import { useState } from 'react';
import { useLanguage } from '../../i18n/language';
import { Button } from '../../components/ui/Button';
import { ButtonLink } from '../../components/ui/ButtonLink';
import styles from './RoomPreview.module.scss';

interface Props {
  loading?: boolean;
  unavailable?: boolean;
  onRetry: () => void;
  onContinue: () => void;
}

// This is a labeled capture of the real room, not a substitute WebGL scene.
// Route links work independently of the renderer, image and JavaScript chunk loading.
export function RoomPreview({ loading = false, unavailable = false, onRetry, onContinue }: Props) {
  const { locale } = useLanguage();
  const zh = locale === 'zh';
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <div className={styles.preview}>
      <div className={styles.picture}>
        {!imageFailed ? (
          <img
            src="/media/projects/digital-room.jpg"
            width="970"
            height="540"
            alt={
              zh
                ? '房间预览：工作台、项目墙、书架和健身区'
                : 'Room preview: workspace, project wall, bookshelf and gym'
            }
            onError={() => setImageFailed(true)}
          />
        ) : (
          <p>{zh ? '欢迎来到 Eason 的房间' : 'Welcome to Eason’s Room'}</p>
        )}
        <span>{zh ? '房间预览' : 'Room preview'}</span>
      </div>
      <div className={styles.content}>
        <h2>{zh ? '自在探索这个空间' : 'Explore the room'}</h2>
        <p>
          {zh
            ? '发现作品、Shopify 资源与背后的故事。'
            : 'Discover the work, Shopify library and stories behind the space.'}
        </p>
        <nav aria-label={zh ? '房间预览入口' : 'Room preview destinations'}>
          <ButtonLink to="/projects">{zh ? '浏览项目' : 'Projects'} ↗</ButtonLink>
          <ButtonLink to="/library" variant="outline">
            {zh ? '资源库' : 'Library'} ↗
          </ButtonLink>
          <ButtonLink to="/about" variant="outline">
            {zh ? '关于我' : 'About me'} ↗
          </ButtonLink>
        </nav>
        <div className={styles.status}>
          <p role="status">
            {loading
              ? zh
                ? '正在加载 3D 房间，你可以随时开始浏览。'
                : 'Preparing the 3D room… You can explore right away.'
              : unavailable
                ? zh
                  ? '房间预览模式 · 当前浏览器暂未能启动 3D，你仍可完整浏览项目与内容。'
                  : 'Room preview mode · The 3D room couldn’t start in this browser. You can still explore all projects and content.'
                : zh
                  ? '轻量浏览模式 · 所有作品与联系入口仍可使用。'
                  : 'Lightweight view · Projects, the library and contact remain available.'}
          </p>
          <Button variant="outline" onClick={loading ? onContinue : onRetry}>
            {loading ? (zh ? '继续轻量浏览' : 'Continue without 3D') : zh ? '尝试 3D' : 'Try 3D'}
          </Button>
        </div>
      </div>
    </div>
  );
}
