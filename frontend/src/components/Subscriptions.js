import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import NavegadorPrincipal from '../components/Navbar';
import { Container, Card, Button, Alert } from 'react-bootstrap';

function Subscriptions() {
  const { user } = useContext(AuthContext);
  const [subscriptions, setSubscriptions] = useState([]);
  const [error, setError] = useState('');

  // Obtener suscripciones del usuario
  useEffect(() => {
    const fetchSubscriptions = async () => {
      if (!user) return;
      try {
        const res = await fetch(`http://localhost:30000/backend/user-service/api/users/${user.id}/subscriptions`);
        if (!res.ok) throw new Error('Error al obtener suscripciones');
        const data = await res.json();
        setSubscriptions(data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchSubscriptions();
  }, [user]);

  // Crear nueva suscripción
  const handleSubscribe = async (plan_code) => {
    try {
      const startDate = new Date().toISOString().split('T')[0];

      // 1️⃣ Crear suscripción
      const resSub = await fetch('http://localhost:30000/backend/user-service/api/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: user.id,
          plan_code,
          start_date: startDate,
          end_date: null,
        }),
      });

      if (!resSub.ok) throw new Error('Error al suscribirse');
      const newSub = await resSub.json();

      // 2️⃣ Si es PREMIUM, crear pago
      if (plan_code === 'PREMIUM') {
        const resPay = await fetch(`http://localhost:30000/backend/user-service/api/subscriptions/${newSub.id}/payments`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subscription_id: newSub.id,
            amount: 50.00, // Ejemplo: precio del plan PREMIUM
            provider: 'Stripe', // o cualquier proveedor
            status: 'APPROVED',
            paid_at: new Date().toISOString(),
          }),
        });
        if (!resPay.ok) throw new Error('Error al registrar pago');
      }

      setSubscriptions([...subscriptions, newSub]);
      alert('Suscripción creada correctamente!');
    } catch (err) {
      setError(err.message);
    }
  };

  // Cancelar suscripción
  const handleCancel = async (subId) => {
    try {
      const res = await fetch(`http://localhost:30000/backend/user-service/api/subscriptions/${subId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'CANCELLED' }),
      });
      if (!res.ok) throw new Error('Error al cancelar suscripción');
      const updated = await res.json();
      setSubscriptions(subscriptions.map(sub => sub.id === subId ? { ...sub, status: 'CANCELLED' } : sub));
      alert('Suscripción cancelada');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ backgroundColor: '#121212', minHeight: '100vh', color: 'white', display: 'flex', flexDirection: 'column' }}>
      <NavegadorPrincipal />
      <Container style={{ flex: 1, padding: '2rem' }}>
        <h2>Mis Suscripciones</h2>
        {error && <Alert variant="danger">{error}</Alert>}

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {subscriptions.length === 0 && <p>No tienes suscripciones activas.</p>}
          {subscriptions.map((sub) => (
            <Card key={sub.id} style={{ width: '200px', backgroundColor: '#ffffffff' }}>
              <Card.Body>
                <Card.Title>{sub.plan_code}</Card.Title>
                <Card.Text>
                  Estado: {sub.status}<br/>
                  Inicio: {sub.start_date}<br/>
                  Fin: {sub.end_date || 'Indefinido'}
                </Card.Text>
                {sub.status === 'ACTIVE' && (
                  <Button variant="danger" onClick={() => handleCancel(sub.id)}>
                    Cancelar
                  </Button>
                )}
              </Card.Body>
            </Card>
          ))}
        </div>

        <h3 style={{ marginTop: '2rem' }}>Suscribirse a un plan</h3>
        <Button variant="success" onClick={() => handleSubscribe('FREE')} style={{ marginRight: '1rem' }}>
          FREE
        </Button>
        <Button variant="primary" onClick={() => handleSubscribe('PREMIUM')}>
          PREMIUM
        </Button>
      </Container>
    </div>
  );
}

export default Subscriptions;