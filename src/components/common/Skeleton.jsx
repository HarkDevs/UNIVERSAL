const Skeleton = ({
  width = '100%',
  height = '16px',
  borderRadius = '8px',
  variant = 'text',
  style = {},
}) => {
  const variants = {
    text: { width, height: height || '16px', borderRadius: '6px' },
    title: { width: width || '60%', height: height || '24px', borderRadius: '8px' },
    circle: { width: height, height, borderRadius: '50%' },
    card: { width: '100%', height: height || '180px', borderRadius: '20px' },
    button: { width: width || '120px', height: height || '44px', borderRadius: '12px' },
  };

  const v = variants[variant] || variants.text;

  return (
    <div
      style={{
        width: v.width,
        height: v.height,
        borderRadius: v.borderRadius,
        background:
          'linear-gradient(90deg, rgba(148,163,184,0.08) 25%, rgba(148,163,184,0.18) 50%, rgba(148,163,184,0.08) 75%)',
        backgroundSize: '1000px 100%',
        animation: 'shimmer 1.6s infinite linear',
        ...style,
      }}
    />
  );
};

export const SkeletonCard = () => (
  <div
    style={{
      padding: '24px',
      borderRadius: '20px',
      background: 'rgba(21, 27, 46, 0.6)',
      border: '1px solid rgba(148, 163, 184, 0.12)',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
    }}
  >
    <Skeleton variant="title" width="50%" />
    <Skeleton width="100%" />
    <Skeleton width="85%" />
    <Skeleton width="70%" />
  </div>
);

export const SkeletonRow = () => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      padding: '16px',
      borderRadius: '14px',
      background: 'rgba(21, 27, 46, 0.5)',
      border: '1px solid rgba(148, 163, 184, 0.1)',
    }}
  >
    <Skeleton variant="circle" height="44px" />
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <Skeleton width="30%" height="14px" />
      <Skeleton width="60%" height="12px" />
    </div>
    <Skeleton variant="button" width="80px" height="32px" />
  </div>
);

export const SkeletonGrid = ({ count = 6, columns = 3 }) => (
  <div
    style={{
      display: 'grid',
      gridTemplateColumns: `repeat(${columns}, 1fr)`,
      gap: '20px',
    }}
  >
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default Skeleton;