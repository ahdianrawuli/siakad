class CriteriaBuilder {
  constructor(table, mode = 'insert') {
    this.table = table;
    this.mode = mode; 
    this.columns = [];
    this.values = [];
    this.placeholders = [];
    this.index = 1;
    this.primaryKey = null;
    // Additional for select mode
    this.selectColumns = ['*'];
    this.whereClauses = [];
    this.orderClause = '';
    this.limitClause = '';
    this.offsetClause = '';
  }

  select(cols) {
    if (Array.isArray(cols) && cols.length > 0) {
      this.selectColumns = cols;
    }
    return this;
  }

  where(column, value) {
    if (value !== undefined && value !== null && value !== '') {
      const placeholder = `$${this.index++}`;
      this.whereClauses.push(`${column} = ${placeholder}`);
      this.values.push(value);
    }
    return this;
  }

  orderBy(column, direction = 'ASC') {
    this.orderClause = `ORDER BY ${column} ${direction}`;
    return this;
  }

  limit(limitVal) {
    if (limitVal !== undefined && limitVal !== null) {
      const placeholder = `$${this.index++}`;
      this.limitClause = `LIMIT ${placeholder}`;
      this.values.push(limitVal);
    }
    return this;
  }

  offset(offsetVal) {
    if (offsetVal !== undefined && offsetVal !== null) {
      const placeholder = `$${this.index++}`;
      this.offsetClause = `OFFSET ${placeholder}`;
      this.values.push(offsetVal);
    }
    return this;
  }

  whereId(column, value) {
    this.primaryKey = { column, value };
    return this;
  }

  set(column, value) {
    if (value !== undefined && value !== null && value !== '') {
      this.columns.push(column);
      this.values.push(value);
      this.placeholders.push(`$${this.index++}`);
    }
    return this;
  }

  build() {
    if (this.mode === 'select') {
      let sql = `SELECT ${this.selectColumns.join(', ')} FROM ${this.table}`;
      if (this.whereClauses.length > 0) {
        sql += ` WHERE ${this.whereClauses.join(' AND ')}`;
      }
      if (this.orderClause) {
        sql += ` ${this.orderClause}`;
      }
      if (this.limitClause) {
        sql += ` ${this.limitClause}`;
      }
      if (this.offsetClause) {
        sql += ` ${this.offsetClause}`;
      }
      return { sql, params: this.values };
    }

    if (this.mode === 'insert') {
      const sql = `
        INSERT INTO ${this.table} (${this.columns.join(', ')})
        VALUES (${this.placeholders.join(', ')})
        RETURNING id;
      `;
      return { sql, params: this.values };
    }

    if (this.mode === 'update') {
      if (!this.primaryKey) {
        throw new Error("Primary key required for update operation.");
      }

      const assignments = this.columns
        .map((col, i) => `${col} = ${this.placeholders[i]}`)
        .join(', ');

      // Add primary key as last parameter
      this.values.push(this.primaryKey.value);
      const pkPlaceholder = `$${this.index}`;

      const sql = `
        UPDATE ${this.table}
        SET ${assignments}
        WHERE ${this.primaryKey.column} = ${pkPlaceholder}
        RETURNING id;
      `;
      return { sql, params: this.values };
    }

    throw new Error("Unknown builder mode.");
  }
}

module.exports = CriteriaBuilder;