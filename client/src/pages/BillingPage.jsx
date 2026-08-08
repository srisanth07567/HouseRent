import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axiosInstance from '../api/axiosInstance';
import { 
  CreditCard, 
  FileText, 
  DollarSign, 
  Calendar, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Download, 
  Printer, 
  Filter, 
  Search, 
  PlusCircle, 
  Building2, 
  User as UserIcon,
  X,
  ShieldCheck
} from 'lucide-react';

const BillingPage = () => {
  const { user } = useContext(AuthContext);
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected bill for view/invoice modal
  const [selectedBill, setSelectedBill] = useState(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);

  // Selected bill for payment modal
  const [payModalBill, setPayModalBill] = useState(null);
  const [showPayModal, setShowPayModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [paying, setPaying] = useState(false);
  const [paySuccess, setPaySuccess] = useState(false);

  // Issue Bill Modal (For Owners / Admins)
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [properties, setProperties] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [newBillData, setNewBillData] = useState({
    propertyId: '',
    tenantId: '',
    billingMonth: `${new Date().toLocaleString('default', { month: 'long' })} ${new Date().getFullYear()}`,
    rentAmount: '',
    utilityCharges: 0,
    maintenanceFee: 0,
    taxAmount: 0,
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    notes: 'Monthly house rent and maintenance charges.',
  });
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    fetchBills();
    if (user?.role === 'owner' || user?.role === 'admin') {
      fetchPropertiesAndTenants();
    }
  }, [user]);

  const fetchBills = async () => {
    try {
      setLoading(true);
      const { data } = await axiosInstance.get('/billing');
      setBills(data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch billing statements');
      setLoading(false);
    }
  };

  const fetchPropertiesAndTenants = async () => {
    try {
      const propRes = await axiosInstance.get('/properties');
      setProperties(propRes.data);
    } catch (err) {
      console.error('Error fetching properties/tenants', err);
    }
  };

  const handlePaySubmit = async (e) => {
    e.preventDefault();
    if (!payModalBill) return;

    try {
      setPaying(true);
      const { data } = await axiosInstance.post(`/billing/pay/${payModalBill._id}`, {
        paymentMethod,
        transactionId: `TXN-${Math.floor(10000000 + Math.random() * 90000000)}`,
      });

      setPaySuccess(true);
      setTimeout(() => {
        setPaySuccess(false);
        setShowPayModal(false);
        setPayModalBill(null);
        fetchBills();
      }, 1500);
    } catch (err) {
      alert(err.response?.data?.message || 'Payment processing failed');
    } finally {
      setPaying(false);
    }
  };

  const handleCreateBillSubmit = async (e) => {
    e.preventDefault();
    try {
      setCreating(true);
      await axiosInstance.post('/billing', newBillData);
      setShowCreateModal(false);
      fetchBills();
      setNewBillData({
        propertyId: '',
        tenantId: '',
        billingMonth: `${new Date().toLocaleString('default', { month: 'long' })} ${new Date().getFullYear()}`,
        rentAmount: '',
        utilityCharges: 0,
        maintenanceFee: 0,
        taxAmount: 0,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        notes: 'Monthly house rent and maintenance charges.',
      });
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create bill');
    } finally {
      setCreating(false);
    }
  };

  // Filtering
  const filteredBills = bills.filter((bill) => {
    const matchesFilter =
      filterStatus === 'all'
        ? true
        : filterStatus === 'unpaid'
        ? bill.paymentStatus === 'unpaid' || bill.paymentStatus === 'overdue'
        : bill.paymentStatus === filterStatus;

    const query = searchQuery.toLowerCase();
    const matchesSearch =
      bill.invoiceNumber?.toLowerCase().includes(query) ||
      bill.property?.title?.toLowerCase().includes(query) ||
      bill.billingMonth?.toLowerCase().includes(query);

    return matchesFilter && matchesSearch;
  });

  // Calculate Statistics
  const totalOutstanding = bills
    .filter((b) => b.paymentStatus !== 'paid')
    .reduce((acc, b) => acc + b.totalAmount, 0);

  const totalPaid = bills
    .filter((b) => b.paymentStatus === 'paid')
    .reduce((acc, b) => acc + b.totalAmount, 0);

  const paidCount = bills.filter((b) => b.paymentStatus === 'paid').length;
  const unpaidCount = bills.filter((b) => b.paymentStatus !== 'paid').length;

  const defaultImage = 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80';

  return (
    <div className="container-fluid max-w-7xl py-5 px-4 px-md-5">
      {/* Header Banner */}
      <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between mb-4 gap-3 bg-white p-4 rounded-4 shadow-sm border">
        <div>
          <div className="d-flex align-items-center gap-2 text-primary fw-bold text-uppercase fs-7 tracking-wider mb-1">
            <CreditCard size={18} /> Rent & Utility Management
          </div>
          <h2 className="fw-extrabold text-dark mb-1">View Bill & Billing Statements</h2>
          <p className="text-muted mb-0">Track monthly rent invoices, download official receipts, and make online payments.</p>
        </div>

        {(user?.role === 'owner' || user?.role === 'admin') && (
          <div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn btn-primary rounded-3 px-4 py-2 d-flex align-items-center gap-2 fw-semibold shadow-sm"
            >
              <PlusCircle size={18} /> Issue New Bill
            </button>
          </div>
        )}
      </div>

      {/* Stats Summary Section */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="text-muted fs-7 fw-semibold">Total Outstanding Due</span>
              <div className="p-2 bg-danger-subtle text-danger rounded-3">
                <AlertTriangle size={20} />
              </div>
            </div>
            <h3 className="fw-extrabold text-danger mb-1">${totalOutstanding.toLocaleString()}</h3>
            <span className="fs-7 text-muted">{unpaidCount} unpaid invoice(s) pending</span>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="text-muted fs-7 fw-semibold">Total Paid Receipts</span>
              <div className="p-2 bg-success-subtle text-success rounded-3">
                <CheckCircle2 size={20} />
              </div>
            </div>
            <h3 className="fw-extrabold text-success mb-1">${totalPaid.toLocaleString()}</h3>
            <span className="fs-7 text-muted">{paidCount} cleared invoice(s)</span>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="text-muted fs-7 fw-semibold">Billing Accounts</span>
              <div className="p-2 bg-primary-subtle text-primary rounded-3">
                <FileText size={20} />
              </div>
            </div>
            <h3 className="fw-extrabold text-dark mb-1">{bills.length}</h3>
            <span className="fs-7 text-muted">Total statements registered</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="card border-0 shadow-sm rounded-4 p-3 mb-4 bg-white">
        <div className="row g-3 align-items-center">
          <div className="col-md-6 col-lg-4">
            <div className="position-relative">
              <Search size={18} className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
              <input
                type="text"
                className="form-control ps-5 rounded-3"
                placeholder="Search invoice number, property..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="col-md-6 col-lg-8 d-flex flex-wrap align-items-center justify-content-md-end gap-2">
            <span className="text-muted fs-7 fw-semibold d-flex align-items-center gap-1">
              <Filter size={16} /> Filter Status:
            </span>
            <button
              onClick={() => setFilterStatus('all')}
              className={`btn btn-sm rounded-3 px-3 fw-semibold ${filterStatus === 'all' ? 'btn-primary' : 'btn-light text-secondary'}`}
            >
              All ({bills.length})
            </button>
            <button
              onClick={() => setFilterStatus('unpaid')}
              className={`btn btn-sm rounded-3 px-3 fw-semibold ${filterStatus === 'unpaid' ? 'btn-danger' : 'btn-light text-secondary'}`}
            >
              Unpaid / Due ({unpaidCount})
            </button>
            <button
              onClick={() => setFilterStatus('paid')}
              className={`btn btn-sm rounded-3 px-3 fw-semibold ${filterStatus === 'paid' ? 'btn-success' : 'btn-light text-secondary'}`}
            >
              Paid ({paidCount})
            </button>
          </div>
        </div>
      </div>

      {/* Bills Cards Grid */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
          <p className="mt-3 text-muted">Loading billing statements...</p>
        </div>
      ) : error ? (
        <div className="alert alert-danger rounded-4 p-4 text-center">{error}</div>
      ) : filteredBills.length === 0 ? (
        <div className="card border-0 shadow-sm rounded-4 p-5 text-center bg-white">
          <FileText size={48} className="text-muted mx-auto mb-3" />
          <h5 className="fw-bold text-dark">No Billing Records Found</h5>
          <p className="text-muted">There are no invoices matching your current filter criteria.</p>
        </div>
      ) : (
        <div className="row g-4">
          {filteredBills.map((bill) => {
            const isPaid = bill.paymentStatus === 'paid';
            const propImg = bill.property?.images?.[0] || defaultImage;

            return (
              <div key={bill._id} className="col-md-6 col-lg-4">
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden h-100 bg-white hover-shadow transition-all">
                  <div className="p-4 d-flex flex-column h-100">
                    {/* Header */}
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <div>
                        <span className="badge bg-light text-dark font-monospace fs-7 border px-2 py-1 rounded-2">
                          {bill.invoiceNumber}
                        </span>
                        <div className="text-muted fs-7 mt-1">{bill.billingMonth}</div>
                      </div>
                      <span
                        className={`badge rounded-pill px-3 py-2 fw-semibold fs-7 ${
                          isPaid ? 'bg-success-subtle text-success border border-success' : 'bg-danger-subtle text-danger border border-danger'
                        }`}
                      >
                        {isPaid ? '✓ PAID' : '⚠ UNPAID'}
                      </span>
                    </div>

                    {/* Property Thumbnail & Info */}
                    <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3 mb-3">
                      <img
                        src={propImg}
                        alt={bill.property?.title}
                        className="rounded-3"
                        style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = defaultImage;
                        }}
                      />
                      <div className="overflow-hidden">
                        <h6 className="fw-bold text-dark text-truncate mb-1">{bill.property?.title || 'Rent Property'}</h6>
                        <small className="text-muted text-truncate d-block">
                          {bill.property?.location?.area}, {bill.property?.location?.city}
                        </small>
                      </div>
                    </div>

                    {/* Cost Breakdown */}
                    <div className="mb-3 fs-7">
                      <div className="d-flex justify-content-between py-1 border-bottom border-light">
                        <span className="text-muted">Monthly House Rent:</span>
                        <span className="fw-semibold text-dark">${bill.rentAmount?.toLocaleString()}</span>
                      </div>
                      {bill.utilityCharges > 0 && (
                        <div className="d-flex justify-content-between py-1 border-bottom border-light">
                          <span className="text-muted">Utilities (Electricity/Water):</span>
                          <span className="fw-semibold text-dark">${bill.utilityCharges?.toLocaleString()}</span>
                        </div>
                      )}
                      {bill.maintenanceFee > 0 && (
                        <div className="d-flex justify-content-between py-1 border-bottom border-light">
                          <span className="text-muted">Building Maintenance:</span>
                          <span className="fw-semibold text-dark">${bill.maintenanceFee?.toLocaleString()}</span>
                        </div>
                      )}
                      <div className="d-flex justify-content-between py-2 fw-bold text-dark fs-6 mt-1">
                        <span>Total Due:</span>
                        <span className="text-primary">${bill.totalAmount?.toLocaleString()}</span>
                      </div>
                    </div>

                    {/* Due Date Indicator */}
                    <div className="d-flex align-items-center gap-2 fs-7 text-muted mb-4 mt-auto">
                      <Calendar size={15} className="text-secondary" />
                      <span>Due Date: <strong>{new Date(bill.dueDate).toLocaleDateString()}</strong></span>
                    </div>

                    {/* Action Buttons */}
                    <div className="d-flex gap-2">
                      <button
                        onClick={() => {
                          setSelectedBill(bill);
                          setShowInvoiceModal(true);
                        }}
                        className="btn btn-outline-secondary rounded-3 w-100 d-flex align-items-center justify-content-center gap-1 fs-7 fw-semibold py-2"
                      >
                        <FileText size={16} /> View Invoice
                      </button>

                      {!isPaid && user?.role === 'tenant' && (
                        <button
                          onClick={() => {
                            setPayModalBill(bill);
                            setShowPayModal(true);
                          }}
                          className="btn btn-primary rounded-3 w-100 d-flex align-items-center justify-content-center gap-1 fs-7 fw-semibold py-2"
                        >
                          <CreditCard size={16} /> Pay Now
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* INVOICE RECEIPT MODAL */}
      {showInvoiceModal && selectedBill && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content rounded-4 border-0 shadow-lg">
              <div className="modal-header border-0 pb-0 pe-4 pt-4">
                <h5 className="modal-title fw-bold text-dark d-flex align-items-center gap-2">
                  <FileText className="text-primary" /> Invoice Statement
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowInvoiceModal(false)}
                ></button>
              </div>

              <div className="modal-body p-4 p-md-5" id="printable-invoice">
                {/* Invoice Header */}
                <div className="d-flex justify-content-between align-items-start border-bottom pb-4 mb-4">
                  <div>
                    <h3 className="fw-extrabold text-primary mb-1">RentHub Management</h3>
                    <p className="text-muted fs-7 mb-0">Official House Rent & Utility Receipt</p>
                  </div>
                  <div className="text-end">
                    <span className="badge bg-light text-dark font-monospace fs-6 border p-2 mb-2 d-inline-block">
                      {selectedBill.invoiceNumber}
                    </span>
                    <div className="text-muted fs-7">Issued Date: {new Date(selectedBill.createdAt).toLocaleDateString()}</div>
                    <div className="text-muted fs-7">Billing Period: <strong>{selectedBill.billingMonth}</strong></div>
                  </div>
                </div>

                {/* Billed To / Billed By */}
                <div className="row g-4 mb-4">
                  <div className="col-6">
                    <h6 className="fw-bold text-uppercase fs-7 text-muted tracking-wider mb-2">Billed To (Tenant)</h6>
                    <div className="fw-bold text-dark">{selectedBill.tenant?.name || 'Tenant User'}</div>
                    <div className="text-muted fs-7">{selectedBill.tenant?.email}</div>
                    <div className="text-muted fs-7">{selectedBill.tenant?.phone}</div>
                  </div>
                  <div className="col-6 text-end">
                    <h6 className="fw-bold text-uppercase fs-7 text-muted tracking-wider mb-2">Issued By (Landlord)</h6>
                    <div className="fw-bold text-dark">{selectedBill.owner?.name || 'Landlord Owner'}</div>
                    <div className="text-muted fs-7">{selectedBill.owner?.email}</div>
                    <div className="text-muted fs-7">{selectedBill.property?.title}</div>
                  </div>
                </div>

                {/* Table Breakdown */}
                <div className="table-responsive mb-4">
                  <table className="table table-bordered align-middle mb-0">
                    <thead className="table-light">
                      <tr className="fs-7 text-uppercase text-muted">
                        <th>Description</th>
                        <th className="text-end" style={{ width: '140px' }}>Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong className="text-dark">House Rent Fee</strong>
                          <div className="text-muted fs-7">Monthly base rental charge for {selectedBill.property?.title}</div>
                        </td>
                        <td className="text-end fw-semibold">${selectedBill.rentAmount?.toLocaleString()}</td>
                      </tr>
                      {selectedBill.utilityCharges > 0 && (
                        <tr>
                          <td>
                            <strong className="text-dark">Utility Charges</strong>
                            <div className="text-muted fs-7">Water & electricity usage fee</div>
                          </td>
                          <td className="text-end fw-semibold">${selectedBill.utilityCharges?.toLocaleString()}</td>
                        </tr>
                      )}
                      {selectedBill.maintenanceFee > 0 && (
                        <tr>
                          <td>
                            <strong className="text-dark">Maintenance & Building Cleaning</strong>
                            <div className="text-muted fs-7">Shared facility upkeep fee</div>
                          </td>
                          <td className="text-end fw-semibold">${selectedBill.maintenanceFee?.toLocaleString()}</td>
                        </tr>
                      )}
                      {selectedBill.taxAmount > 0 && (
                        <tr>
                          <td>
                            <strong className="text-dark">Service & Processing Tax</strong>
                          </td>
                          <td className="text-end fw-semibold">${selectedBill.taxAmount?.toLocaleString()}</td>
                        </tr>
                      )}
                    </tbody>
                    <tfoot>
                      <tr className="table-light">
                        <td className="fw-bold text-dark fs-5">Total Invoice Amount</td>
                        <td className="text-end fw-extrabold text-primary fs-5">${selectedBill.totalAmount?.toLocaleString()}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                {/* Status & Payment Method Details */}
                <div className="p-3 rounded-3 bg-light d-flex align-items-center justify-content-between">
                  <div>
                    <div className="fs-7 text-muted">Payment Status:</div>
                    <span className={`fw-bold ${selectedBill.paymentStatus === 'paid' ? 'text-success' : 'text-danger'}`}>
                      {selectedBill.paymentStatus === 'paid' ? '✓ PAID IN FULL' : 'UNPAID STATEMENT'}
                    </span>
                    {selectedBill.transactionId && (
                      <div className="fs-7 text-muted mt-1">Transaction Ref: <code>{selectedBill.transactionId}</code></div>
                    )}
                  </div>
                  {selectedBill.paymentStatus === 'paid' && (
                    <div className="text-end">
                      <span className="badge bg-success text-white px-3 py-2 rounded-2 fs-7">
                        Paid via {selectedBill.paymentMethod || 'Online Payment'}
                      </span>
                      <div className="fs-7 text-muted mt-1">
                        {new Date(selectedBill.paidDate || selectedBill.updatedAt).toLocaleDateString()}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="modal-footer border-0 p-4 pt-0">
                <button
                  type="button"
                  className="btn btn-outline-secondary rounded-3 px-4 d-flex align-items-center gap-2"
                  onClick={() => window.print()}
                >
                  <Printer size={18} /> Print Receipt
                </button>
                <button
                  type="button"
                  className="btn btn-secondary rounded-3 px-4"
                  onClick={() => setShowInvoiceModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PAYMENT MODAL */}
      {showPayModal && payModalBill && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content rounded-4 border-0 shadow-lg">
              <div className="modal-header border-0 pb-0 pe-4 pt-4">
                <h5 className="modal-title fw-bold text-dark d-flex align-items-center gap-2">
                  <CreditCard className="text-primary" /> Pay Rent Invoice
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowPayModal(false)}
                ></button>
              </div>

              {paySuccess ? (
                <div className="modal-body p-5 text-center">
                  <CheckCircle2 size={64} className="text-success mb-3 animate-bounce" />
                  <h4 className="fw-bold text-dark">Payment Successful!</h4>
                  <p className="text-muted mb-0">Your rent payment has been processed and cleared successfully.</p>
                </div>
              ) : (
                <form onSubmit={handlePaySubmit}>
                  <div className="modal-body p-4">
                    <div className="p-3 bg-primary-subtle rounded-3 mb-4">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="text-primary fw-semibold fs-7">Invoice Number: {payModalBill.invoiceNumber}</span>
                        <span className="fw-bold text-primary fs-5">${payModalBill.totalAmount?.toLocaleString()}</span>
                      </div>
                      <div className="text-muted fs-7 mt-1">{payModalBill.property?.title}</div>
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-semibold text-dark">Select Payment Gateway</label>
                      <select
                        className="form-select rounded-3"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      >
                        <option value="Credit Card">Credit / Debit Card</option>
                        <option value="UPI">UPI / QR Code Transfer</option>
                        <option value="Net Banking">Net Banking</option>
                        <option value="Bank Transfer">Direct Bank Transfer</option>
                      </select>
                    </div>

                    {paymentMethod === 'Credit Card' && (
                      <>
                        <div className="mb-3">
                          <label className="form-label fw-semibold text-dark fs-7">Cardholder Name</label>
                          <input
                            type="text"
                            className="form-control rounded-3"
                            placeholder="John Doe"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            required
                          />
                        </div>
                        <div className="mb-3">
                          <label className="form-label fw-semibold text-dark fs-7">Card Number</label>
                          <input
                            type="text"
                            className="form-control rounded-3"
                            placeholder="4532 •••• •••• 8892"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            required
                          />
                        </div>
                        <div className="row g-2 mb-3">
                          <div className="col-6">
                            <label className="form-label fw-semibold text-dark fs-7">Expiry</label>
                            <input type="text" className="form-control rounded-3" placeholder="MM/YY" required />
                          </div>
                          <div className="col-6">
                            <label className="form-label fw-semibold text-dark fs-7">CVV Code</label>
                            <input type="password" className="form-control rounded-3" placeholder="123" maxLength="4" required />
                          </div>
                        </div>
                      </>
                    )}

                    <div className="d-flex align-items-center gap-2 text-muted fs-7 mt-3">
                      <ShieldCheck size={18} className="text-success" />
                      <span>256-Bit Encrypted Secure Checkout</span>
                    </div>
                  </div>

                  <div className="modal-footer border-0 p-4 pt-0">
                    <button
                      type="button"
                      className="btn btn-light rounded-3 px-4"
                      onClick={() => setShowPayModal(false)}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={paying}
                      className="btn btn-primary rounded-3 px-4 d-flex align-items-center gap-2 fw-semibold"
                    >
                      {paying ? 'Processing...' : `Pay $${payModalBill.totalAmount?.toLocaleString()}`}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CREATE BILL MODAL (For Owner/Admin) */}
      {showCreateModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content rounded-4 border-0 shadow-lg">
              <div className="modal-header border-0 pb-0 pe-4 pt-4">
                <h5 className="modal-title fw-bold text-dark d-flex align-items-center gap-2">
                  <PlusCircle className="text-primary" /> Issue Rent Invoice Bill
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowCreateModal(false)}
                ></button>
              </div>

              <form onSubmit={handleCreateBillSubmit}>
                <div className="modal-body p-4">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark fs-7">Select Property</label>
                      <select
                        className="form-select rounded-3"
                        value={newBillData.propertyId}
                        onChange={(e) => {
                          const prop = properties.find((p) => p._id === e.target.value);
                          setNewBillData({
                            ...newBillData,
                            propertyId: e.target.value,
                            rentAmount: prop ? prop.price : newBillData.rentAmount,
                          });
                        }}
                        required
                      >
                        <option value="">-- Choose Property --</option>
                        {properties.map((p) => (
                          <option key={p._id} value={p._id}>
                            {p.title} (${p.price}/mo)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold text-dark fs-7">Billing Month</label>
                      <input
                        type="text"
                        className="form-control rounded-3"
                        placeholder="e.g. September 2026"
                        value={newBillData.billingMonth}
                        onChange={(e) => setNewBillData({ ...newBillData, billingMonth: e.target.value })}
                        required
                      />
                    </div>

                    <div className="col-md-3">
                      <label className="form-label fw-semibold text-dark fs-7">Base Rent ($)</label>
                      <input
                        type="number"
                        className="form-control rounded-3"
                        value={newBillData.rentAmount}
                        onChange={(e) => setNewBillData({ ...newBillData, rentAmount: e.target.value })}
                        required
                      />
                    </div>

                    <div className="col-md-3">
                      <label className="form-label fw-semibold text-dark fs-7">Utilities ($)</label>
                      <input
                        type="number"
                        className="form-control rounded-3"
                        value={newBillData.utilityCharges}
                        onChange={(e) => setNewBillData({ ...newBillData, utilityCharges: e.target.value })}
                      />
                    </div>

                    <div className="col-md-3">
                      <label className="form-label fw-semibold text-dark fs-7">Maintenance ($)</label>
                      <input
                        type="number"
                        className="form-control rounded-3"
                        value={newBillData.maintenanceFee}
                        onChange={(e) => setNewBillData({ ...newBillData, maintenanceFee: e.target.value })}
                      />
                    </div>

                    <div className="col-md-3">
                      <label className="form-label fw-semibold text-dark fs-7">Due Date</label>
                      <input
                        type="date"
                        className="form-control rounded-3"
                        value={newBillData.dueDate}
                        onChange={(e) => setNewBillData({ ...newBillData, dueDate: e.target.value })}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="form-label fw-semibold text-dark fs-7">Notes / Instructions</label>
                      <textarea
                        className="form-control rounded-3"
                        rows="2"
                        value={newBillData.notes}
                        onChange={(e) => setNewBillData({ ...newBillData, notes: e.target.value })}
                      ></textarea>
                    </div>
                  </div>
                </div>

                <div className="modal-footer border-0 p-4 pt-0">
                  <button
                    type="button"
                    className="btn btn-light rounded-3 px-4"
                    onClick={() => setShowCreateModal(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={creating}
                    className="btn btn-primary rounded-3 px-4 fw-semibold"
                  >
                    {creating ? 'Generating Invoice...' : 'Generate & Issue Bill'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillingPage;
