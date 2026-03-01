import jsonwebtoken from 'jsonwebtoken';

const generateToken = (user) => {
  return jsonwebtoken.sign(
    {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

export { generateToken };