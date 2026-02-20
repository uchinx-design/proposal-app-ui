// js/app.js
document.addEventListener('DOMContentLoaded', () => {
    const user = requireAuth();
    if (user && user.isAdmin) {
        document.getElementById('nav-approval').style.display = 'inline-block';
    }
});

function toggleBatchMode() {
    const mode = document.getElementById('mode').value;
    if (mode === 'Batch') {
        document.getElementById('single-fields').style.display = 'none';
        document.getElementById('batch-fields').style.display = 'block';
    } else {
        document.getElementById('single-fields').style.display = 'block';
        document.getElementById('batch-fields').style.display = 'none';
    }
}

document.getElementById('proposalForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const user = getUser();
    const mode = document.getElementById('mode').value;
    const btn = document.getElementById('submitBtn');
    const statusMsg = document.getElementById('statusMessage');
    
    btn.disabled = true;
    btn.innerText = 'Memproses...';
    statusMsg.innerHTML = '';

    try {
        let targetWebhook = '';
        const formData = new FormData();
        formData.append('user_name', user.name);
        formData.append('user_email', user.email);
        formData.append('mode', mode);

        if (mode === 'Single') {
            const jenisAset = document.getElementById('jenis_aset').value;
            formData.append('jenis_aset', jenisAset);
            formData.append('template', jenisAset); // Gunakan jenis_aset sbg template
            formData.append('nama_aset', document.getElementById('nama_aset').value);
            formData.append('lokasi', document.getElementById('lokasi').value);
            formData.append('ukuran', document.getElementById('ukuran').value);
            formData.append('harga', document.getElementById('harga').value);
            formData.append('traffic', document.getElementById('traffic').value);
            
            const fileInput = document.getElementById('foto_lokasi');
            if (fileInput.files.length > 0) {
                formData.append('foto_lokasi', fileInput.files[0]);
            }

            // Route ke webhook yang benar berdasarkan jenis aset
            targetWebhook = jenisAset === 'Internal' ? CONFIG.N8N_WEBHOOK_APPROVAL : CONFIG.N8N_WEBHOOK_SINGLE;
            
        } else {
            formData.append('sheet_id', document.getElementById('sheet_id').value);
            targetWebhook = CONFIG.N8N_WEBHOOK_BATCH;
        }

        const response = await fetch(targetWebhook, {
            method: 'POST',
            body: formData 
        });

        if (response.ok) {
            const result = await response.json();
            if (result.status === 'pending') {
                statusMsg.innerHTML = '<span class="success">Request dikirim, menunggu approval atasan.</span>'; //
            } else {
                statusMsg.innerHTML = `<span class="success">Berhasil! <a href="${result.link}" target="_blank">Buka Proposal</a></span>`;
            }
            document.getElementById('proposalForm').reset();
        } else {
            throw new Error('Gagal menghubungi server n8n.');
        }

    } catch (error) {
        statusMsg.innerHTML = `<span class="error">Error: ${error.message}</span>`;
    } finally {
        btn.disabled = false;
        btn.innerText = 'Generate Proposal';
    }
});