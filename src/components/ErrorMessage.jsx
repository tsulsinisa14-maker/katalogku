import Icon from './Icon.jsx';

export default function ErrorMessage({ message }) {
  return (
    <div className="state error">
      <Icon name="alert" size={40} />
      {message}
    </div>
  );
}