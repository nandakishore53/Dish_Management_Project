const jwt = require('jsonwebtoken');

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (email === 'admin@test.com' && password === 'admin123') {
      res.json({
        _id: '1',
        email: email,
        token: jwt.sign({ id: '1' }, process.env.JWT_SECRET || 'secret', {
          expiresIn: process.env.JWT_EXPIRE || '30d'
        })
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { login };
