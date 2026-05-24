'use server';

export async function submitOrder(formData: FormData) {
  const name = formData.get('name');
  const email = formData.get('email');
  const capStyle = formData.get('capStyle');
  const quantity = formData.get('quantity');
  const address = formData.get('address');
  const paymentMethod = formData.get('paymentMethod');
  const items = formData.get('items'); // JSON string of cart items

  const orderData = {
    name,
    email,
    capStyle,
    quantity,
    address,
    paymentMethod,
    items: items ? JSON.parse(items as string) : [],
    timestamp: new Date().toISOString(),
  };

  console.log('New Order Received:', orderData);

  // In a real implementation, you would use something like:
  // 1. Google Sheets API via 'google-spreadsheet' package
  // 2. A webhook URL (Zapier/Make)
  // 3. A database (Supabase/Prisma)
  
  const SPREADSHEET_WEBHOOK_URL = process.env.SPREADSHEET_WEBHOOK_URL;
  const GOOGLE_SHEET_ID = '1Go5ECgJdSGfMsrV2pYsLrxXAN5YU4IcHEGuhlviggD8';

  if (SPREADSHEET_WEBHOOK_URL) {
    try {
      const response = await fetch(SPREADSHEET_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...orderData, googleSheetId: GOOGLE_SHEET_ID }),
      });
      
      if (!response.ok) throw new Error('Failed to sync with spreadsheet');
    } catch (error) {
      console.error('Spreadsheet sync error:', error);
      // We still return success to the user but log the error
    }
  }

  // Simulate delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  return { success: true };
}
