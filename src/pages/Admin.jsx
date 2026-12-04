
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { supabase } from '../supabase'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  X,
  Upload,
  RefreshCw,
  FileText,
  MessageCircle
} from 'lucide-react'
import './admin.css'

export default function Admin() {
  const location = useLocation()
  const [session, setSession] = useState(null)
  const [authView, setAuthView] = useState(
    new URLSearchParams(location.search).get('view') === 'reset-password' ? 'reset' : 'login'
  )
  const [resetEmailSent, setResetEmailSent] = useState(false)
  const [resetSuccess, setResetSuccess] = useState(false)
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [authorized, setAuthorized] = useState(false)
  const [checking, setChecking] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [section, setSection] = useState('dashboard')
  const [exchangeRate, setExchangeRate] = useState('185')
  const [exchangeRateInput, setExchangeRateInput] = useState('185')
  const [savingExchangeRate, setSavingExchangeRate] = useState(false)
  const [exchangeRateMessage, setExchangeRateMessage] = useState('')
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [orders, setOrders] = useState([])
  const [orderItems, setOrderItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [exporting, setExporting] = useState(false)
  const [deletingOrderId, setDeletingOrderId] = useState(null)

  const emptyForm = {
    name: '',
    slug: '',
    sku: '',
    category_id: '',
    description: '',
    price_usd: '15',
    price_lrd: '',
    stock_quantity: '0',
    image_path: '',
    is_active: true
  }

  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    let mounted = true

    const checkUser = async () => {
      const { data } = await supabase.auth.getSession()

      if (!mounted) return

      if (data.session) {
        await verifyAdmin(data.session)
      } else {
        setChecking(false)
      }
    }

    checkUser()

    const { data: listener } = supabase.auth.onAuthStateChange(
      async (event, newSession) => {
        if (!mounted) return

        setSession(newSession)

        if (event === 'PASSWORD_RECOVERY') {
          setAuthView('reset')
          setError('')
          setChecking(false)
          return
        }

        if (newSession) {
          await verifyAdmin(newSession)
        } else {
          setAuthorized(false)
          setChecking(false)
          if (event === 'SIGNED_OUT') setAuthView('login')
        }
      }
    )

    return () => {
      mounted = false
      listener.subscription.unsubscribe()
    }
  }, [])

  const verifyAdmin = async (currentSession) => {
    setChecking(true)

    const { data, error } = await supabase
      .from('admin_users')
      .select('user_id')
      .eq('user_id', currentSession.user.id)
      .maybeSingle()

    setSession(currentSession)

    if (error || !data) {
      setAuthorized(false)
      setError('This account is not authorized to manage PUSH-THRU.')
    } else {
      setAuthorized(true)
      setError('')
      await loadDashboard()
      await loadExchangeRate()
    }

    setChecking(false)
  }

  const loadDashboard = async () => {
    setLoading(true)

    const [productResult, categoryResult, orderResult] =
      await Promise.all([
        supabase.from('products').select('*, categories(name)').order('created_at', { ascending: false }),
        supabase.from('categories').select('*').order('name'),
        supabase.from('orders').select('*').order('created_at', { ascending: false })
      ])

    if (productResult.error) setError(productResult.error.message)
    else setProducts(productResult.data || [])

    if (categoryResult.error) setError(categoryResult.error.message)
    else setCategories(categoryResult.data || [])

    if (orderResult.error) {
      setError(orderResult.error.message)
      setOrders([])
      setOrderItems([])
    } else {
      const loadedOrders = orderResult.data || []
      setOrders(loadedOrders)

      if (loadedOrders.length) {
        const { data: loadedItems, error: itemsError } = await supabase
          .from('order_items')
          .select('order_id, product_name, quantity, unit_price_usd, unit_price_lrd')
          .in('order_id', loadedOrders.map(order => order.id))

        if (itemsError) {
          setError(`Could not load order items: ${itemsError.message}`)
          setOrderItems([])
        } else {
          setOrderItems(loadedItems || [])
        }
      } else {
        setOrderItems([])
      }
    }

    setLoading(false)
  }

  const login = async (event) => {
    event.preventDefault()
    setError('')
    setChecking(true)

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      setError(error.message)
      setChecking(false)
      return
    }

    await verifyAdmin(data.session)
  }

  const loadExchangeRate = async () => {
    const { data, error } = await supabase
      .from('store_settings')
      .select('usd_to_lrd')
      .eq('id', 'default')
      .single()

    if (error) {
      setExchangeRateMessage(`Could not load exchange rate: ${error.message}`)
      return
    }

    const rate = Number(data.usd_to_lrd)
    setExchangeRate(String(rate))
    setExchangeRateInput(String(rate))
    setExchangeRateMessage('')
  }

  const saveExchangeRate = async (event) => {
    event.preventDefault()
    setExchangeRateMessage('')

    const rate = Number(exchangeRateInput)

    if (!Number.isFinite(rate) || rate <= 0) {
      setExchangeRateMessage('Enter a valid rate greater than zero.')
      return
    }

    setSavingExchangeRate(true)

    const { error } = await supabase
      .from('store_settings')
      .update({
        usd_to_lrd: rate,
        updated_at: new Date().toISOString()
      })
      .eq('id', 'default')

    if (error) {
      setExchangeRateMessage(`Could not save rate: ${error.message}`)
    } else {
      setExchangeRate(String(rate))
      setExchangeRateInput(String(rate))
      setExchangeRateMessage('Exchange rate updated successfully.')
    }

    setSavingExchangeRate(false)
  }

  const logout = async () => {
    await supabase.auth.signOut()
    setSession(null)
    setAuthorized(false)
    setPassword('')
  }

  const sendPasswordReset = async (event) => {
    event.preventDefault()
    setError('')
    setResetEmailSent(false)
    setChecking(true)

    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/admin?view=reset-password`
    })

    if (error) {
      setError(error.message)
    } else {
      // Use the same confirmation for all addresses to avoid revealing which
      // email addresses have registered accounts.
      setResetEmailSent(true)
    }

    setChecking(false)
  }

  const updateAdminPassword = async (event) => {
    event.preventDefault()
    setError('')

    if (newPassword.length < 8) {
      setError('Your new password must contain at least 8 characters.')
      return
    }

    if (newPassword !== confirmNewPassword) {
      setError('The passwords do not match. Please check both fields.')
      return
    }

    setChecking(true)
    const { error } = await supabase.auth.updateUser({ password: newPassword })

    if (error) {
      setError(error.message)
      setChecking(false)
      return
    }

    // End the recovery session so the administrator signs in with the new password.
    await supabase.auth.signOut()
    setSession(null)
    setAuthorized(false)
    setPassword('')
    setNewPassword('')
    setConfirmNewPassword('')
    setAuthView('login')
    setResetSuccess(true)
    setChecking(false)
    window.history.replaceState({}, '', '/admin')
  }

  const openNewProduct = () => {
    setEditing(null)
    setForm(emptyForm)
    setShowForm(true)
  }

  const openEditProduct = (product) => {
    setEditing(product.id)
    setForm({
      name: product.name || '',
      slug: product.slug || '',
      sku: product.sku || '',
      category_id: product.category_id || '',
      description: product.description || '',
      price_usd: String(product.price_usd ?? ''),
      price_lrd: String(product.price_lrd ?? ''),
      stock_quantity: String(product.stock_quantity ?? 0),
      image_path: product.image_path || '',
      is_active: product.is_active
    })
    setShowForm(true)
  }

  const updateField = (event) => {
    const { name, value, type, checked } = event.target

    setForm(old => ({
      ...old,
      [name]: type === 'checkbox' ? checked : value,
      ...(name === 'name' && !editing
        ? {
            slug: value
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, '-')
              .replace(/(^-|-$)/g, '')
          }
        : {})
    }))
  }

  const uploadImage = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be smaller than 5 MB.')
      return
    }

    setUploading(true)
    setError('')

    const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, '-')
    const path = `${Date.now()}-${safeName}`

    const { error: uploadError } = await supabase.storage
      .from('push-thru-products')
      .upload(path, file, { upsert: false })

    if (uploadError) {
      setError(uploadError.message)
      setUploading(false)
      return
    }

    const { data } = supabase.storage
      .from('push-thru-products')
      .getPublicUrl(path)

    setForm(old => ({ ...old, image_path: data.publicUrl }))
    setUploading(false)
  }

  const saveProduct = async (event) => {
    event.preventDefault()
    setError('')

    if (!form.name.trim() || !form.slug.trim()) {
      setError('Product name is required.')
      return
    }

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      sku: form.sku.trim() || null,
      category_id: form.category_id || null,
      description: form.description.trim(),
      price_usd: Number(form.price_usd),
      price_lrd: form.price_lrd === '' ? null : Number(form.price_lrd),
      stock_quantity: Number(form.stock_quantity),
      image_path: form.image_path || null,
      is_active: form.is_active,
      updated_at: new Date().toISOString()
    }

    if (
      !Number.isFinite(payload.price_usd) ||
      payload.price_usd < 0 ||
      !Number.isInteger(payload.stock_quantity) ||
      payload.stock_quantity < 0 ||
      (payload.price_lrd !== null &&
        (!Number.isFinite(payload.price_lrd) || payload.price_lrd < 0))
    ) {
      setError('Enter valid prices and a whole-number stock quantity.')
      return
    }

    setLoading(true)

    const result = editing
      ? await supabase.from('products').update(payload).eq('id', editing)
      : await supabase.from('products').insert(payload)

    if (result.error) {
      setError(result.error.message)
      setLoading(false)
      return
    }

    setShowForm(false)
    setEditing(null)
    setForm(emptyForm)
    await loadDashboard()
  }

  const deleteProduct = async (product) => {
    if (!window.confirm(`Delete "${product.name}"?`)) return

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', product.id)

    if (error) {
      setError(error.message)
      return
    }

    await loadDashboard()
  }

  const changeOrderStatus = async (orderId, status) => {
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId)

    if (error) setError(error.message)
    else await loadDashboard()
  }

  const openCustomerWhatsApp = (order) => {
    const enteredPhone = String(order.customer_phone || '').trim()
    let phone = enteredPhone.replace(/\D/g, '')

    // Convert a Liberian local number beginning with 0 to international format.
    if (phone.startsWith('0')) {
      phone = `231${phone.slice(1)}`
    }

    if (phone.length < 8) {
      setError(`The phone number saved for ${order.customer_name} is not valid. Edit the customer's number before opening WhatsApp.`)
      return
    }

    const items = orderItems.filter(item => item.order_id === order.id)
    const usd = value => `$${Number(value || 0).toFixed(2)}`
    const lrd = value => `L$${Number(value || 0).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`

    const itemLines = items.length
      ? items.map(item =>
          `• ${item.product_name} × ${item.quantity} — ${usd(Number(item.unit_price_usd || 0) * Number(item.quantity || 0))}`
        ).join('\n')
      : 'Item details are not available in the dashboard.'

    const currencyChoice = String(order.currency_display || 'usd').toUpperCase()
    const totalLines = [
      `Subtotal (USD): ${usd(order.subtotal_usd)}`,
      order.subtotal_lrd == null ? null : `Subtotal (LRD): ${lrd(order.subtotal_lrd)}`,
      `Customer currency choice: ${currencyChoice}`
    ].filter(Boolean).join('\n')

    const message = [
      `Hello ${order.customer_name},`,
      '',
      'Thank you for placing an order with PUSH-THRU!',
      '',
      `Order reference: ${String(order.id).slice(0, 8).toUpperCase()}`,
      `Order date: ${new Date(order.created_at).toLocaleString()}`,
      `Current status: ${String(order.status || 'pending').toUpperCase()}`,
      '',
      'ORDER DETAILS',
      itemLines,
      '',
      totalLines,
      '',
      order.delivery_address ? `Delivery address: ${order.delivery_address}` : null,
      order.customer_notes ? `Customer notes: ${order.customer_notes}` : null,
      '',
      'Please reply to confirm the order details and arrange delivery.',
      'PUSH-THRU — Made in Liberia.'
    ].filter(line => line !== null).join('\n')

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const deleteOrder = async (order) => {
    const confirmed = window.confirm(
      `Permanently delete order from ${order.customer_name} for $${Number(order.subtotal_usd || 0).toFixed(2)}? This cannot be undone.`
    )
    if (!confirmed) return

    setDeletingOrderId(order.id)
    setError('')

    // Delete line items first so this also works when the foreign key is not configured to cascade.
    const { error: itemsError } = await supabase
      .from('order_items')
      .delete()
      .eq('order_id', order.id)

    if (itemsError) {
      setError(`Could not delete order items: ${itemsError.message}`)
      setDeletingOrderId(null)
      return
    }

    const { error: orderError } = await supabase
      .from('orders')
      .delete()
      .eq('id', order.id)

    if (orderError) {
      setError(`Order items were deleted, but the order could not be deleted: ${orderError.message}`)
      setDeletingOrderId(null)
      await loadDashboard()
      return
    }

    setOrders(current => current.filter(item => item.id !== order.id))
    setDeletingOrderId(null)
  }

  const exportOrdersPDF = async () => {
    if (!orders.length) {
      setError('There are no orders to export yet.')
      return
    }

    const printWindow = window.open('', '_blank')
    if (!printWindow) {
      setError('Your browser blocked the PDF window. Allow pop-ups for this site and try again.')
      return
    }

    setExporting(true)
    setError('')

    const orderIds = orders.map(order => order.id)
    const { data: orderItems, error: itemsError } = await supabase
      .from('order_items')
      .select('order_id, product_name, quantity, unit_price_usd, unit_price_lrd')
      .in('order_id', orderIds)
      .order('created_at', { ascending: true })

    if (itemsError) {
      printWindow.close()
      setError(`Could not load order details for the PDF: ${itemsError.message}`)
      setExporting(false)
      return
    }

    const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]))
    const usd = value => `$${Number(value || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    const lrd = value => value == null ? '—' : `L$${Number(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    const totalUSD = orders.reduce((sum, order) => sum + Number(order.subtotal_usd || 0), 0)
    const knownLRDOrders = orders.filter(order => order.subtotal_lrd != null)
    const totalLRD = knownLRDOrders.reduce((sum, order) => sum + Number(order.subtotal_lrd || 0), 0)
    const itemsByOrder = (orderItems || []).reduce((map, item) => {
      (map[item.order_id] ||= []).push(item)
      return map
    }, {})

    const orderRows = orders.map(order => {
      const items = itemsByOrder[order.id] || []
      const itemRows = items.length
        ? `<ul>${items.map(item => `<li>${escapeHTML(item.product_name)} × ${Number(item.quantity || 0)} — ${usd(Number(item.unit_price_usd || 0) * Number(item.quantity || 0))}</li>`).join('')}</ul>`
        : '<span class="muted">No saved item details</span>'
      return `<section class="order"><h2>Order ${escapeHTML(String(order.id).slice(0, 8).toUpperCase())}</h2>
        <div class="details"><span><b>Customer:</b> ${escapeHTML(order.customer_name)}</span><span><b>Phone:</b> ${escapeHTML(order.customer_phone)}</span>
        <span><b>Date:</b> ${escapeHTML(new Date(order.created_at).toLocaleString())}</span><span><b>Status:</b> ${escapeHTML(order.status)}</span>
        <span><b>Currency choice:</b> ${escapeHTML(String(order.currency_display || 'USD').toUpperCase())}</span></div>
        <h3>Items</h3>${itemRows}<div class="totals"><b>Total USD: ${usd(order.subtotal_usd)}</b><b>Total LRD: ${lrd(order.subtotal_lrd)}</b></div></section>`
    }).join('')

    const report = `<!doctype html><html><head><meta charset="utf-8"><title>PUSH-THRU Order Records</title><style>
      *{box-sizing:border-box}body{font-family:Arial,sans-serif;color:#171717;margin:28px;font-size:12px}header{border-bottom:3px solid #222;padding-bottom:14px;margin-bottom:18px}h1{font-size:24px;margin:0 0 5px}h2{font-size:16px;margin:0 0 10px}h3{font-size:12px;margin:12px 0 5px}.muted{color:#777}.summary{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:18px 0}.summary div{border:1px solid #ccc;padding:12px}.summary strong{display:block;font-size:17px;margin-top:5px}.order{border:1px solid #bbb;padding:14px;margin:14px 0;page-break-inside:avoid}.details{display:grid;grid-template-columns:1fr 1fr;gap:6px}.order ul{margin:5px 0;padding-left:20px}.totals{display:flex;gap:24px;border-top:1px solid #ddd;padding-top:9px;margin-top:10px}.note{font-size:10px;color:#666;margin-top:10px}@media print{body{margin:12mm}.no-print{display:none}}
      </style></head><body><header><h1>PUSH-THRU — Order Records</h1><div>Made in Liberia · Generated ${escapeHTML(new Date().toLocaleString())}</div></header>
      <div class="summary"><div>Total orders<strong>${orders.length}</strong></div><div>Combined USD order value<strong>${usd(totalUSD)}</strong></div><div>Combined LRD order value (saved records)<strong>${lrd(totalLRD)}</strong></div></div>
      <p class="note">LRD total includes only orders with an LRD amount saved. Older orders without an LRD total are excluded; they are not estimated or converted.</p>
      ${orderRows}<button class="no-print" onclick="window.print()">Print / Save as PDF</button><script>window.onload=()=>setTimeout(()=>window.print(),300)<\/script></body></html>`

    printWindow.document.open()
    printWindow.document.write(report)
    printWindow.document.close()
    setExporting(false)
  }

  if (checking) {
    return <div className="admin-loading">Checking administrator access...</div>
  }

  if (!session || !authorized || authView === 'reset') {
    if (authView === 'reset') {
      return (
        <div className="admin-login-page">
          <form className="admin-login-card" onSubmit={updateAdminPassword}>
            <img src="/push-thru-logo.png" alt="PUSH-THRU" />
            <span className="admin-eyebrow">ACCOUNT RECOVERY</span>
            <h1>Reset Password</h1>
            <p>Choose a new password for your PUSH-THRU administrator account.</p>

            {!session ? (
              <>
                <div className="admin-error">
                  This recovery link is invalid or has expired. Request a new password-reset email to continue.
                </div>
                <button type="button" className="admin-primary" onClick={() => {
                  setAuthView('forgot')
                  setError('')
                  window.history.replaceState({}, '', '/admin')
                }}>
                  Request a new reset link
                </button>
              </>
            ) : (
              <>
                <label>New password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                />

                <label>Confirm new password</label>
                <input
                  type="password"
                  value={confirmNewPassword}
                  onChange={e => setConfirmNewPassword(e.target.value)}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  placeholder="Enter the new password again"
                />

                {error && <div className="admin-error">{error}</div>}

                <button className="admin-primary" disabled={checking}>
                  {checking ? 'Updating password...' : 'Save new password'}
                </button>
              </>
            )}
            <a href="/" className="admin-back-link">← Back to store</a>
          </form>
        </div>
      )
    }

    if (authView === 'forgot') {
      return (
        <div className="admin-login-page">
          <form className="admin-login-card" onSubmit={sendPasswordReset}>
            <img src="/push-thru-logo.png" alt="PUSH-THRU" />
            <span className="admin-eyebrow">ACCOUNT RECOVERY</span>
            <h1>Forgot Password?</h1>
            <p>Enter the email address associated with your administrator account. We will send you a secure password-reset link.</p>

            <label>Email address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoComplete="email"
              placeholder="admin@example.com"
            />

            {error && <div className="admin-error">{error}</div>}
            {resetEmailSent && (
              <div className="admin-success">
                If an account exists for that email address, a password-reset link has been sent. Check your inbox and spam folder.
              </div>
            )}

            <button className="admin-primary" disabled={checking}>
              {checking ? 'Sending email...' : 'Send reset link'}
            </button>
            <button type="button" className="admin-text-button" onClick={() => {
              setAuthView('login')
              setError('')
              setResetEmailSent(false)
            }}>
              ← Back to sign in
            </button>
          </form>
        </div>
      )
    }

    return (
      <div className="admin-login-page">
        <form className="admin-login-card" onSubmit={login}>
          <img src="/push-thru-logo.png" alt="PUSH-THRU" />
          <span className="admin-eyebrow">SECURE ADMINISTRATION</span>
          <h1>Admin Login</h1>
          <p>Sign in to manage your PUSH-THRU store.</p>

          <label>Email address</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            autoComplete="username"
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            autoComplete="current-password"
          />

          {resetSuccess && (
            <div className="admin-success">
              Your password has been updated successfully. Sign in using your new password.
            </div>
          )}
          {error && <div className="admin-error">{error}</div>}

          <button className="admin-primary" disabled={checking}>
            {checking ? 'Signing in...' : 'Sign in'}
          </button>

          <button type="button" className="admin-forgot-link" onClick={() => {
            setAuthView('forgot')
            setError('')
            setResetEmailSent(false)
          }}>
            Forgot password?
          </button>

          <a href="/" className="admin-back-link">← Back to store</a>
        </form>
      </div>
    )
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <img src="/push-thru-logo.png" alt="PUSH-THRU" />

        <span className="admin-sidebar-label">MANAGEMENT</span>

        <button
          className={section === 'dashboard' ? 'active' : ''}
          onClick={() => setSection('dashboard')}
        >
          <LayoutDashboard size={18} /> Overview
        </button>

        <button
          className={section === 'products' ? 'active' : ''}
          onClick={() => setSection('products')}
        >
          <Package size={18} /> Products
        </button>

        <button
          className={section === 'orders' ? 'active' : ''}
          onClick={() => setSection('orders')}
        >
          <ShoppingCart size={18} /> Orders
        </button>

        <button
          className={section === 'exchange-rate' ? 'active' : ''}
          onClick={() => {
            setSection('exchange-rate')
            loadExchangeRate()
          }}
        >
          <span style={{ fontSize: '18px', fontWeight: 700, lineHeight: 1 }}>$</span> Exchange Rate
        </button>

        <div className="admin-sidebar-bottom">
          <a href="/">View storefront ↗</a>
          <button onClick={logout}><LogOut size={18} /> Sign out</button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="admin-eyebrow">PUSH-THRU MANAGEMENT</span>
            <h1>
              {section === 'dashboard' ? 'Overview' :
                section === 'products' ? 'Products' :
                section === 'orders' ? 'Orders' : 'Exchange Rate'}
            </h1>
          </div>
          <span className="admin-user">{session.user.email}</span>
        </header>

        {error && <div className="admin-error">{error}</div>}

        {section === 'dashboard' && (
          <>
            <div className="admin-stats">
              <article><span>Total products</span><strong>{products.length}</strong></article>
              <article><span>Active products</span><strong>{products.filter(p => p.is_active).length}</strong></article>
              <article><span>Pending orders</span><strong>{orders.filter(o => o.status === 'pending').length}</strong></article>
              <article><span>Total orders</span><strong>{orders.length}</strong></article>
            </div>

            <section className="admin-panel">
              <div className="admin-panel-heading">
                <div><h2>Recent products</h2><p>Your latest store products</p></div>
                <button className="admin-primary" onClick={openNewProduct}>
                  <Plus size={17} /> Add product
                </button>
              </div>
              <ProductTable products={products.slice(0, 5)} onEdit={openEditProduct} onDelete={deleteProduct} />
            </section>
          </>
        )}

        {section === 'products' && (
          <section className="admin-panel">
            <div className="admin-panel-heading">
              <div><h2>Product catalogue</h2><p>Add and manage your manufactured products</p></div>
              <button className="admin-primary" onClick={openNewProduct}>
                <Plus size={17} /> Add product
              </button>
            </div>
            <ProductTable products={products} onEdit={openEditProduct} onDelete={deleteProduct} />
          </section>
        )}

        {section === 'orders' && (
          <section className="admin-panel">
            <div className="admin-panel-heading" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 260px', minWidth: 0 }}><h2>Customer orders</h2><p>Review orders, keep records, and update their status</p></div>
              <div className="admin-actions" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '12px', flex: '0 0 auto', flexWrap: 'nowrap', marginLeft: 'auto' }}>
                <button className="admin-secondary" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', whiteSpace: 'nowrap', minWidth: '118px', padding: '11px 16px' }} onClick={exportOrdersPDF} disabled={exporting || orders.length === 0}>
                  <FileText size={16} /> {exporting ? 'Preparing PDF...' : 'Export PDF'}
                </button>
                <button className="admin-secondary" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', whiteSpace: 'nowrap', minWidth: '104px', padding: '11px 16px' }} onClick={loadDashboard}>
                  <RefreshCw size={16} /> Refresh
                </button>
              </div>
            </div>

            {orders.length === 0 ? <p className="admin-empty">No orders yet.</p> :
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead><tr><th>Customer</th><th>Phone</th><th>Total (USD)</th><th>Total (LRD)</th><th>Currency choice</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id}>
                        <td>{order.customer_name}</td>
                        <td>{order.customer_phone}</td>
                        <td>${Number(order.subtotal_usd).toFixed(2)}</td>
                        <td>{order.subtotal_lrd == null ? '—' : `L$${Number(order.subtotal_lrd).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}</td>
                        <td>{String(order.currency_display || 'usd').toUpperCase()}</td>
                        <td>{new Date(order.created_at).toLocaleDateString()}</td>
                        <td>
                          <select value={order.status} onChange={e => changeOrderStatus(order.id, e.target.value)}>
                            {['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map(status =>
                              <option key={status} value={status}>{status}</option>
                            )}
                          </select>
                        </td>
                        <td>
                          <div className="admin-actions" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                            <button
                              className="admin-secondary"
                              title="Open WhatsApp with a prepared order message"
                              onClick={() => openCustomerWhatsApp(order)}
                              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', whiteSpace: 'nowrap' }}
                            >
                              <MessageCircle size={15} /> WhatsApp
                            </button>
                            <button
                              className="admin-secondary"
                              title="Permanently delete this order"
                              onClick={() => deleteOrder(order)}
                              disabled={deletingOrderId === order.id}
                            >
                              <Trash2 size={15} /> {deletingOrderId === order.id ? 'Deleting...' : 'Delete'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            }
          </section>
        )}

        {section === 'exchange-rate' && (
          <section className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>USD to LRD exchange rate</h2>
                <p>Set the Liberian dollar value used for currency conversion in the store</p>
              </div>
            </div>

            <div style={{ marginBottom: '22px' }}>
              <span style={{ display: 'block', color: 'var(--text-muted, #777)', fontSize: '13px', marginBottom: '6px' }}>
                Current exchange rate
              </span>
              <strong style={{ fontSize: '28px' }}>
                1 USD = LRD {Number(exchangeRate).toLocaleString('en-US', {
                  maximumFractionDigits: 4
                })}
              </strong>
            </div>

            <form onSubmit={saveExchangeRate} style={{ maxWidth: '460px' }}>
              <label htmlFor="usd-to-lrd-rate">New rate (LRD for 1 USD)</label>
              <input
                id="usd-to-lrd-rate"
                type="number"
                min="0.0001"
                step="0.0001"
                value={exchangeRateInput}
                onChange={event => setExchangeRateInput(event.target.value)}
                required
              />

              <p style={{ color: 'var(--text-muted, #777)', fontSize: '13px', lineHeight: 1.6, margin: '8px 0 18px' }}>
                Example: enter 185 to set US$1 = L$185. The new rate is saved for the store.
              </p>

              {exchangeRateMessage && (
                <div className={exchangeRateMessage.includes('successfully') ? 'admin-success' : 'admin-error'}>
                  {exchangeRateMessage}
                </div>
              )}

              <div className="admin-form-actions">
                <button
                  type="button"
                  className="admin-secondary"
                  onClick={() => {
                    setExchangeRateInput(exchangeRate)
                    setExchangeRateMessage('')
                  }}
                >
                  Reset
                </button>
                <button className="admin-primary" disabled={savingExchangeRate}>
                  {savingExchangeRate ? 'Saving rate...' : 'Save exchange rate'}
                </button>
              </div>
            </form>
          </section>
        )}

        <button className="admin-refresh" onClick={loadDashboard}>
          <RefreshCw size={15} /> Refresh dashboard data
        </button>
      </main>

      {showForm && (
        <div className="admin-modal-backdrop">
          <form className="admin-product-form" onSubmit={saveProduct}>
            <div className="admin-modal-heading">
              <div><span className="admin-eyebrow">PRODUCT CATALOGUE</span><h2>{editing ? 'Edit product' : 'Add new product'}</h2></div>
              <button type="button" className="admin-close" onClick={() => setShowForm(false)}><X /></button>
            </div>

            <label>Product name *</label>
            <input name="name" value={form.name} onChange={updateField} required />

            <label>Product URL slug *</label>
            <input name="slug" value={form.slug} onChange={updateField} required />

            <label>SKU (optional)</label>
            <input name="sku" value={form.sku} onChange={updateField} />

            <label>Category</label>
            <select name="category_id" value={form.category_id} onChange={updateField}>
              <option value="">Choose category</option>
              {categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select>

            <label>Description</label>
            <textarea name="description" value={form.description} onChange={updateField} rows="3" />

            <div className="admin-form-grid">
              <div><label>Price (USD) *</label><input name="price_usd" type="number" min="0" step="0.01" value={form.price_usd} onChange={updateField} required /></div>
              <div><label>Price (LRD)</label><input name="price_lrd" type="number" min="0" step="0.01" value={form.price_lrd} onChange={updateField} /></div>
              <div><label>Stock quantity *</label><input name="stock_quantity" type="number" min="0" step="1" value={form.stock_quantity} onChange={updateField} required /></div>
            </div>

            <label>Product image</label>
            <label className="admin-upload">
              <Upload size={18} />
              {uploading ? 'Uploading image...' : 'Choose image (max 5 MB)'}
              <input type="file" accept="image/*" onChange={uploadImage} disabled={uploading} />
            </label>

            {form.image_path && <img className="admin-image-preview" src={form.image_path} alt="Product preview" />}

            <label className="admin-checkbox">
              <input type="checkbox" name="is_active" checked={form.is_active} onChange={updateField} />
              Visible in customer shop
            </label>

            <div className="admin-form-actions">
              <button type="button" className="admin-secondary" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="admin-primary" disabled={loading || uploading}>{loading ? 'Saving...' : 'Save product'}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

function ProductTable({ products, onEdit, onDelete }) {
  if (!products.length) return <p className="admin-empty">No products added yet. Click “Add product” to get started.</p>

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>
                <div className="admin-product-cell">
                  {product.image_path ?
                    <img src={product.image_path} alt="" /> :
                    <div className="admin-product-placeholder"><Package size={20} /></div>
                  }
                  <strong>{product.name}</strong>
                </div>
              </td>
              <td>{product.categories?.name || 'Uncategorised'}</td>
              <td>${Number(product.price_usd).toFixed(2)}</td>
              <td>{product.stock_quantity}</td>
              <td><span className={product.is_active ? 'admin-status active' : 'admin-status'}>{product.is_active ? 'Active' : 'Hidden'}</span></td>
              <td>
                <div className="admin-actions">
                  <button title="Edit product" onClick={() => onEdit(product)}><Pencil size={16} /></button>
                  <button title="Delete product" onClick={() => onDelete(product)}><Trash2 size={16} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
