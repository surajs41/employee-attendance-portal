"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    // if old table name exists, rename it
    const tables = await queryInterface.showAllTables();
    const tableNames = tables.map((t) => (typeof t === "string" ? t : t.tableName));

    if (tableNames.includes("attendances") && !tableNames.includes("attendance")) {
      await queryInterface.renameTable("attendances", "attendance");
    }

    // add foreign keys for existing DB too
    await queryInterface.sequelize.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint WHERE conname = 'fk_attendance_user'
        ) THEN
          ALTER TABLE "attendance"
          ADD CONSTRAINT "fk_attendance_user"
          FOREIGN KEY ("userId") REFERENCES "users"("id")
          ON DELETE CASCADE ON UPDATE CASCADE;
        END IF;
      END $$;
    `);

    await queryInterface.sequelize.query(`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM pg_constraint WHERE conname = 'fk_leaves_user'
        ) THEN
          ALTER TABLE "leaves"
          ADD CONSTRAINT "fk_leaves_user"
          FOREIGN KEY ("userId") REFERENCES "users"("id")
          ON DELETE CASCADE ON UPDATE CASCADE;
        END IF;
      END $$;
    `);
  },

  async down(queryInterface) {
    await queryInterface.sequelize.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1 FROM pg_constraint WHERE conname = 'fk_attendance_user'
        ) THEN
          ALTER TABLE "attendance" DROP CONSTRAINT "fk_attendance_user";
        END IF;
      END $$;
    `);

    await queryInterface.sequelize.query(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1 FROM pg_constraint WHERE conname = 'fk_leaves_user'
        ) THEN
          ALTER TABLE "leaves" DROP CONSTRAINT "fk_leaves_user";
        END IF;
      END $$;
    `);
  },
};
