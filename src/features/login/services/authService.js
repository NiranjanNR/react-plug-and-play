export const loginService = async (email, password) => {
    // Fake API delay
    await new Promise((res) => setTimeout(res, 500));

    if (email === 'test@example.com' && password === '123456') {
        return {
            user: { name: 'Test User', email },
            token: 'fake-jwt-token-123',
        };
    }

    throw new Error('Invalid email or password');
};
