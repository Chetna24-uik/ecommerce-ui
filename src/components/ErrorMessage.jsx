import './ErrorMessage.css';

const ErrorMessage = ({ message }) => {
  return (
    <div className="error-container">
      <div className="error-icon">⚠️</div>
      <h2 className="error-title">Oops! Something went wrong</h2>
      <p className="error-message">{message || 'An unexpected error occurred'}</p>
      <button 
        onClick={() => window.location.reload()} 
        className="error-retry-btn"
      >
        Try Again
      </button>
    </div>
  );
};

export default ErrorMessage;
