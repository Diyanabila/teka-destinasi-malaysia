
let db;

const DB_STORAGE_KEY = "tekaDestinasiDB";

async function openDatabase() {
    if (db) {
        return db;
    }

    if (!window.initSqlJs) {
        throw new Error("Pustaka SQLite tidak berjaya dimuatkan.");
    }

    const SQL = await window.initSqlJs({
        locateFile: file =>
            `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`
    });

    db = new SQL.Database();

    // Cipta jadual pengguna
    db.run(`
        CREATE TABLE IF NOT EXISTS pengguna (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nama_pengguna TEXT,
            kata_laluan TEXT
        )
    `);

    // Cipta jadual soalan
    db.run(`
        CREATE TABLE IF NOT EXISTS soalan (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            gambar TEXT,
            pilihan_a TEXT,
            pilihan_b TEXT,
            pilihan_c TEXT,
            pilihan_d TEXT,
            jawapan TEXT
        )
    `);

    // Cipta jadual markah
    db.run(`
        CREATE TABLE IF NOT EXISTS markah (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nama_pengguna TEXT,
            markah INTEGER,
            tarikh TEXT
        )
    `);

    // Pulihkan data yang pernah disimpan
    const savedData = localStorage.getItem(DB_STORAGE_KEY);

    if (savedData) {
        try {
            const binary = Uint8Array.from(
                atob(savedData),
                char => char.charCodeAt(0)
            );

            db.close();
            db = new SQL.Database(binary);
        } catch (error) {
            console.error("Data database tidak dapat dipulihkan:", error);
        }
    }

    return db;
}

// Simpan database ke localStorage
function simpanDatabase() {
    if (!db) return;

    const data = db.export();

    let binary = "";

    data.forEach(byte => {
        binary += String.fromCharCode(byte);
    });

    localStorage.setItem(
        DB_STORAGE_KEY,
        btoa(binary)
    );
}

// Tambah data ke dalam jadual
function tambahData(jadual, data) {
    if (!db) {
        throw new Error("Database belum dibuka.");
    }

    const lajur = Object.keys(data);
    const nilai = Object.values(data);

    const placeholders = lajur.map(() => "?").join(", ");

    const sql = `
        INSERT INTO ${jadual} (${lajur.join(", ")})
        VALUES (${placeholders})
    `;

    db.run(sql, nilai);

    simpanDatabase();
}

// Dapatkan semua data daripada jadual
function dapatkanSemuaData(jadual) {
    if (!db) {
        throw new Error("Database belum dibuka.");
    }

    const result = db.exec(`SELECT * FROM ${jadual}`);

    if (result.length === 0) {
        return [];
    }

    const columns = result[0].columns;
    const values = result[0].values;

    return values.map(row => {
        const item = {};

        columns.forEach((column, index) => {
            item[column] = row[index];
        });

        return item;
    });
}

// Kemaskini data pengguna
function kemaskiniData(jadual, lajur, nilai, id) {
    if (!db) {
        throw new Error("Database belum dibuka.");
    }

    db.run(
        `UPDATE ${jadual} SET ${lajur} = ? WHERE id = ?`,
        [nilai, id]
    );

    simpanDatabase();
}

// Padam data berdasarkan ID
function padamData(jadual, id) {
    if (!db) {
        throw new Error("Database belum dibuka.");
    }

    db.run(
        `DELETE FROM ${jadual} WHERE id = ?`,
        [id]
    );

    simpanDatabase();
}

export {
    openDatabase,
    tambahData,
    dapatkanSemuaData,
    kemaskiniData,
    padamData,
    simpanDatabase
};
