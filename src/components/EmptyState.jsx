import Icon from './Icon.jsx';

export default function EmptyState({ text = 'Data tidak ditemukan.' }) {
  return (
    <div className="state">
      <Icon name="inbox" size={40} />
      {text}
    </div>
  );
}