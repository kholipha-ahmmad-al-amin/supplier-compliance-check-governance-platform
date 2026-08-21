import express from 'express';
import { SupplierComplianceCheckGovernance } from './domain.mjs';

const app = express();
app.use(express.json());
const platform = new SupplierComplianceCheckGovernance();
app.get('/health', (_request, response) => response.status(200).json({ status: 'ok', service: 'supplier-compliance-check-governance-platform' }));
app.post('/profiles', (request, response) => { try { response.status(201).json(platform.registerProfile(request.body)); } catch (error) { response.status(400).json({ error: error.message }); } });
app.post('/checks', (request, response) => { try { response.status(201).json(platform.initiateCheck(request.body)); } catch (error) { response.status(400).json({ error: error.message }); } });
app.post('/checks/:checkId/complete', (request, response) => { try { response.status(200).json(platform.completeCheck({ checkId: request.params.checkId, ...request.body })); } catch (error) { response.status(400).json({ error: error.message }); } });
app.post('/checks/:checkId/attest', (request, response) => { try { response.status(200).json(platform.attestCheck({ checkId: request.params.checkId, ...request.body })); } catch (error) { response.status(400).json({ error: error.message }); } });
const port = Number(process.env.PORT || 31200);
app.listen(port, '0.0.0.0', () => console.log(`supplier-compliance-check-governance-platform listening on ${port}`));
