import { useState } from 'react';
import { Button, Form, Alert, Spinner } from 'react-bootstrap';

function BulkContentUploader({ type }) {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [successCount, setSuccessCount] = useState(0);
    const [errorCount, setErrorCount] = useState(0);
    const [errors, setErrors] = useState([]);

    const endpointMap = {
        genres: 'http://localhost:30000/backend/content-service/genres',       // Nuevo endpoint de géneros
        contents: 'http://localhost:30000/backend/content-service/contents',   // Películas
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setSuccessCount(0);
        setErrorCount(0);
        setErrors([]);
    };

    const handleUpload = async () => {
        if (!file) return alert('Selecciona un archivo JSON');

        setLoading(true);
        setSuccessCount(0);
        setErrorCount(0);
        setErrors([]);

        try {
            const text = await file.text();
            const data = JSON.parse(text);

            let success = 0;
            let fail = 0;
            const failList = [];

            for (const item of data) {
                try {
                    const res = await fetch(endpointMap[type], {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(item),
                    });
                    if (!res.ok) throw new Error(`Error al cargar ${item.name || item.title}`);
                    success++;
                } catch (err) {
                    fail++;
                    failList.push(err.message);
                }
            }

            setSuccessCount(success);
            setErrorCount(fail);
            setErrors(failList);
        } catch (err) {
            alert('Error al leer el archivo JSON: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
            <h3>Cargar {type === 'genres' ? 'Géneros' : 'Películas'} (Admin)</h3>
            <Form.Group controlId="formFile" className="mb-3">
                <Form.Label>Selecciona archivo JSON</Form.Label>
                <Form.Control type="file" accept=".json" onChange={handleFileChange} />
            </Form.Group>
            <Button onClick={handleUpload} disabled={loading || !file}>
                {loading ? <><Spinner animation="border" size="sm" /> Cargando...</> : 'Subir'}
            </Button>

            {successCount > 0 && (
                <Alert variant="success" className="mt-3">
                    {successCount} {type === 'genres' ? 'géneros' : 'películas'} cargados correctamente.
                </Alert>
            )}

            {errorCount > 0 && (
                <Alert variant="danger" className="mt-3">
                    {errorCount} errores:
                    <ul>
                        {errors.map((e, i) => <li key={i}>{e}</li>)}
                    </ul>
                </Alert>
            )}
        </div>
    );
}

export default BulkContentUploader;