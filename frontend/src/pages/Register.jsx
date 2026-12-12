import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
export default function Register(){const [form,setForm]=useState({name:'',email:'',password:''}),[error,setError]=useState('');const {saveSession}=useAuth(),nav=useNavigate();
const submit=async e=>{e.preventDefault();setError('');try{const {data}=await api.post('/auth/register',form);saveSession(data);nav('/');}catch(err){setError(err.response?.data?.message||'Registration failed.');}};
return <main className="auth-wrap"><section className="auth-card"><span className="eyebrow">JOIN SHOPEASE</span><h1>Create account</h1><p>Your next great find is one step away.</p><form onSubmit={submit} className="form"><label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password (minimum 8 characters)<input type="password" minLength="8" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>{error&&<p className="error">{error}</p>}<button className="wide">Create account</button></form><p className="form-foot">Already registered? <Link to="/login">Log in</Link></p></section></main>}
