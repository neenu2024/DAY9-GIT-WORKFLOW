
const Header = () => {
    const headerStyle = {
        backgroundColor: '#2c3e50',
        color: 'white',
        padding: '20px',
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif'
    };

    const template = `
        <header style="background: #2c3e50; color: white; padding: 20px; text-align: center;">
            <h1>Project Navigation</h1>
            <nav>
                <ul style="list-style: none; display: flex; justify-content: center; gap: 15px;">
                    <li>Home</li>
                    <li>Components</li>
                    <li>GitHub</li>
                </ul>
            </nav>
        </header>
    `;
    return template;
};

export default Header;