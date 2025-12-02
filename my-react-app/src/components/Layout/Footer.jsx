const Footer = () => {
    return (
        <footer style={{ 
            textAlign: 'center', 
            padding: '1rem', 
            backgroundColor: '#34495e', 
            color: 'white', 
            marginTop: '2rem' 
        }}>
            <p>© {new Date().getFullYear()} Reto 18 - React</p>
        </footer>
    )
}

export default Footer