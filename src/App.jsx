

import { useState } from 'react';
import { useUser } from './AppContext'
import './App.css'

const App = () => {
    const {user,setUser} = useUser()
    const [showForm,setShowForm] = useState(false)
    const [isLogin,setIsLogin] = useState(true)

  return (
    <div>
        {user === null ?   <button onClick={() => setShowForm(true)} className='btn-login'>Login</button>:(
            <>
            </>
        )}
        {showForm && (
            <div>
                <AuthForm isLogin={isLogin} setIsLogin={setIsLogin} setShowForm={setShowForm} />
            </div>
        )}
    </div>
  )
}

export default App


const AuthForm = ({ isLogin, setIsLogin, setShowForm }) => {
    const { setUser } = useUser()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value 
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        if (isLogin) {
            // Login logic with API call
            if (formData.email && formData.password) {
                try {
                    const res = await fetch('https://api.escuelajs.co/api/v1/auth/login', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            email: formData.email,
                            password: formData.password
                        })
                    });
                    const token = await res.json();
                    console.log(token);
                    setUser({ email: formData.email, type: 'login' })
                    setShowForm(false)
                } catch (error) {
                    console.error('Login failed:', error);
                    alert('Login failed. Please try again.');
                }
            }
        } else {
            // Register logic
            if (formData.name && formData.email && formData.password && formData.confirmPassword) {
                if (formData.password !== formData.confirmPassword) {
                    alert('Passwords do not match!')
                    return
                }
                setUser({ name: formData.name, email: formData.email, type: 'register' })
                setShowForm(false)
            }
        }
    }

    return (
        <div className='auth-container'>
            <form onSubmit={handleSubmit} className='auth-form'>
                <h2>{isLogin ? 'Login' : 'Register'}</h2>
                
                {!isLogin && (
                    <>
                        <input 
                            type="text" 
                            name="name"
                            placeholder='Full Name' 
                            value={formData.name}
                            onChange={handleChange}
                        />
                        <br/>
                        <br/>
                    </>
                )}
                
                <input 
                    type="email" 
                    name="email"
                    placeholder='Email' 
                    value={formData.email}
                    onChange={handleChange}
                />
                <br/>
                <br/>
                
                <input 
                    type="password" 
                    name="password"
                    placeholder='Password' 
                    value={formData.password}
                    onChange={handleChange}
                />
                <br/>
                <br/>
                
                {!isLogin && (
                    <>
                        <input 
                            type="password" 
                            name="confirmPassword"
                            placeholder='Confirm Password' 
                            value={formData.confirmPassword}
                            onChange={handleChange}
                        />
                        <br/>
                        <br/>
                    </>
                )}
                
                <button type='submit' className='btn-login'>
                    {isLogin ? 'Sign In' : 'Register'}
                </button>
            </form>
            
            <p className='toggle-form'>
                {isLogin ? "Don't have an account? " : 'Already have an account? '}
                <button 
                    type='button'
                    onClick={() => {
                        setIsLogin(!isLogin)
                        setFormData({ name: '', email: '', password: '', confirmPassword: '' })
                    }}
                    className='toggle-btn'
                >
                    {isLogin ? 'Register' : 'Login'}
                </button>
            </p>
        </div>
    )
}