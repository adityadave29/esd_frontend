import { useNavigate } from 'react-router-dom';

const buttonStyle = {
  padding: '10px 20px',
  fontSize: '1rem',
  color: 'white',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  transition: 'all 0.3s',
  margin: '0 10px',
};

const primaryButton = {
  ...buttonStyle,
  backgroundColor: '#4285F4',
  ':hover': {
    backgroundColor: '#3367D6',
  },
};

const secondaryButton = {
  ...buttonStyle,
  backgroundColor: '#5f6368',
  ':hover': {
    backgroundColor: '#3c4043',
  },
};

const NotFoundPage = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    // Go back to the previous page, or to home if there's no history
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <div 
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        textAlign: 'center',
        padding: '0 20px',
        backgroundColor: '#f5f5f5',
      }}
    >
      <h1 style={{ fontSize: '4rem', marginBottom: '1rem', color: '#333' }}>404</h1>
      <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#555' }}>Page Not Found</h2>
      <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#666' }}>
        The page you are looking for doesn't exist or has been moved.
      </p>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <button
          onClick={handleGoBack}
          style={{
            ...buttonStyle,
            backgroundColor: secondaryButton.backgroundColor,
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = secondaryButton[':hover'].backgroundColor;
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = secondaryButton.backgroundColor;
          }}
        >
          ← Go Back
        </button>
        <button
          onClick={() => navigate('/')}
          style={{
            ...buttonStyle,
            backgroundColor: primaryButton.backgroundColor,
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = primaryButton[':hover'].backgroundColor;
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = primaryButton.backgroundColor;
          }}
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default NotFoundPage;
