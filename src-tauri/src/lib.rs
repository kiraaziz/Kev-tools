use dotenvy::dotenv;
use std::env;
use tauri_plugin_sql::{Migration, MigrationKind};

// #[tauri::command]
// fn hello_from_ui() -> String {
//     println!("The void work");
//     String::from("hello world!")
// }

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    dotenv().ok();
    let db_url = env::var("VITE_DATABASE_FILE_NAME").expect("DATABASE_URL must be set");
    let drizzle_version =
        env::var("DRIZZLE_MIGRATION_VERSION").expect("DRIZZLE_MIGRATION_VERSION must be set");

    let migrations = vec![
        // Define your migrations here
        Migration {
            version: 1,
            description: "create_initial_tables",
            sql: Box::leak(
                std::fs::read_to_string(&drizzle_version)
                    .expect("Failed to read SQL")
                    .into_boxed_str(),
            ),
            kind: MigrationKind::Up,
        },
    ];

    tauri::Builder::default()
        .plugin(tauri_plugin_sql::Builder::new().build())
        .plugin(tauri_plugin_opener::init())
        .plugin(
            tauri_plugin_sql::Builder::default()
                .add_migrations(&db_url, migrations)
                .build(),
        )
        // .invoke_handler(tauri::generate_handler![hello_from_ui])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
