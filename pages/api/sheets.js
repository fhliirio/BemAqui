import { GoogleSpreadsheet } from 'google-spreadsheet';

export default async function handler(req, res) {
  try {
    const creds = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT);
    const doc = new GoogleSpreadsheet(process.env.GOOGLE_SHEET_ID);
    await doc.useServiceAccountAuth(creds);
    await doc.loadInfo();

    const pedidosSheet = doc.sheetsByTitle['Pedidos'];
    const prestadoresSheet = doc.sheetsByTitle['Prestadores'];

    if (req.method === 'POST') {
      const { nome, telefone, servico } = req.body;
      await pedidosSheet.addRow({ Nome: nome, Telefone: telefone, Servico: servico });
      return res.status(200).json({ message: 'Pedido salvo!' });
    }

    if (req.method === 'GET') {
      const rows = await prestadoresSheet.getRows();
      const prestadores = rows.map(r => ({
        nome: r.Nome,
        servico: r.Servico,
        telefone: r.Telefone
      }));
      return res.status(200).json({ prestadores });
    }

    return res.status(405).json({ message: 'Método não permitido' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Erro interno', error: error.message });
  }
}
