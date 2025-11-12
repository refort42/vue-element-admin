<template>
  <div class="product-list-container">
    <div class="filter-container">
      <el-button type="primary" icon="el-icon-plus" @click="handleCreate">
        Create Product
      </el-button>
    </div>

    <el-table
      v-loading="loading"
      :data="tableData"
      style="width: 100%"
      stripe
      border
    >
      <el-table-column prop="id" label="ID" width="80" align="center" />
      <el-table-column prop="name" label="Product Name" min-width="200" />
      <el-table-column prop="category" label="Category" width="120" align="center" />
      <el-table-column prop="price" label="Price" width="100" align="right">
        <template slot-scope="scope">
          <span>${{ scope.row.price.toFixed(2) }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="inventory" label="Stock" width="100" align="center" />
      <el-table-column label="Actions" width="200" align="center">
        <template slot-scope="scope">
          <el-button size="small" type="primary" @click="handleEdit(scope.row)">
            Edit
          </el-button>
          <el-button size="small" type="danger" @click="handleDelete(scope.row)">
            Delete
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      :current-page="currentPage"
      :page-sizes="[10, 20, 30, 40]"
      :page-size="pageSize"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script>
export default {
  name: 'ProductList',
  data() {
    return {
      loading: false,
      tableData: [
        {
          id: 1,
          name: 'Sample Product 1',
          category: 'electronics',
          price: 99.99,
          inventory: 50,
          description: 'A sample product for demonstration'
        },
        {
          id: 2,
          name: 'Sample Product 2',
          category: 'clothing',
          price: 29.99,
          inventory: 100,
          description: 'Another sample product'
        }
      ],
      currentPage: 1,
      pageSize: 10,
      total: 2
    }
  },
  methods: {
    handleCreate() {
      this.$router.push('/product/create')
    },
    handleEdit(row) {
      this.$message.info('Edit functionality would be implemented here')
    },
    handleDelete(row) {
      this.$confirm('Delete this product?', 'Warning', {
        confirmButtonText: 'Delete',
        cancelButtonText: 'Cancel',
        type: 'warning'
      }).then(() => {
        this.$message.success('Product deleted successfully')
      }).catch(() => {
        // Cancelled
      })
    },
    handleSizeChange(val) {
      this.pageSize = val
    },
    handleCurrentChange(val) {
      this.currentPage = val
    }
  }
}
</script>

<style lang="scss" scoped>
.product-list-container {
  padding: 20px;

  .filter-container {
    margin-bottom: 20px;
  }

  .el-pagination {
    text-align: right;
    margin-top: 20px;
  }
}
</style>
