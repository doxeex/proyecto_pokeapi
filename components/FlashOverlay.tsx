type Props = { flash: 'ok' | 'no' | null };

export default function FlashOverlay({ flash }: Props) {
  return <div className={`flash${flash ? ` ${flash} show` : ''}`} />;
}
