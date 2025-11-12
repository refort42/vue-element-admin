<template>
  <div class="product-form-container">
    <el-form
      ref="productForm"
      :model="productForm"
      :rules="rules"
      class="form-container"
      label-width="150px"
      @submit.native.prevent
    >
      <div class="form-main-container">
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="Product Name" prop="name">
              <el-input
                v-model="productForm.name"
                placeholder="Enter product name"
                maxlength="100"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="Description" prop="description">
              <el-input
                v-model="productForm.description"
                type="textarea"
                :rows="4"
                placeholder="Enter product description"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Price" prop="price">
              <el-input-number
                v-model="productForm.price"
                :min="0"
                :precision="2"
                placeholder="Enter price"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="Category" prop="category">
              <el-select
                v-model="productForm.category"
                placeholder="Select a category"
              >
                <el-option label="Electronics" value="electronics" />
                <el-option label="Clothing" value="clothing" />
                <el-option label="Food & Beverage" value="food_beverage" />
                <el-option label="Home & Garden" value="home_garden" />
                <el-option label="Sports" value="sports" />
                <el-option label="Books" value="books" />
                <el-option label="Other" value="other" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="Inventory/Stock" prop="inventory">
              <el-input-number
                v-model="productForm.inventory"
                :min="0"
                placeholder="Enter stock quantity"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="Cover Photo" prop="coverPhoto">
              <div class="image-upload-container">
                <el-upload
                  ref="imageUpload"
                  action="https://httpbin.org/post"
                  :auto-upload="false"
                  :on-change="handleImageChange"
                  :on-remove="handleImageRemove"
                  :file-list="imageFileList"
                  list-type="picture-card"
                  :limit="1"
                >
                  <i class="el-icon-plus" />
                </el-upload>
                <div v-if="productForm.coverPhoto" class="image-preview">
                  <img :src="productForm.coverPhoto" alt="Cover Preview">
                </div>
              </div>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="24">
            <div class="form-actions">
              <el-button type="primary" @click="submitForm">Submit</el-button>
              <el-button @click="cancelForm">Cancel</el-button>
            </div>
          </el-col>
        </el-row>
      </div>
    </el-form>
  </div>
</template>

<script>
const defaultForm = {
  name: '',
  description: '',
  price: 0,
  category: '',
  inventory: 0,
  coverPhoto: ''
}

export default {
  name: 'ProductForm',
  data() {
    const validateRequire = (rule, value, callback) => {
      if (value === '' || value === null || value === undefined) {
        callback(new Error(rule.field + ' is required'))
      } else {
        callback()
      }
    }

    const validatePrice = (rule, value, callback) => {
      if (value === '' || value === null || value === undefined || value === 0) {
        callback(new Error('Price is required and must be greater than 0'))
      } else if (value < 0) {
        callback(new Error('Price cannot be negative'))
      } else {
        callback()
      }
    }

    const validateInventory = (rule, value, callback) => {
      if (value === '' || value === null || value === undefined || value === 0) {
        callback(new Error('Inventory is required and must be greater than 0'))
      } else if (value < 0) {
        callback(new Error('Inventory cannot be negative'))
      } else {
        callback()
      }
    }

    return {
      productForm: Object.assign({}, defaultForm),
      imageFileList: [],
      rules: {
        name: [
          { validator: validateRequire, trigger: 'blur' }
        ],
        description: [
          { validator: validateRequire, trigger: 'blur' }
        ],
        price: [
          { validator: validatePrice, trigger: 'blur' }
        ],
        category: [
          { validator: validateRequire, trigger: 'change' }
        ],
        inventory: [
          { validator: validateInventory, trigger: 'blur' }
        ],
        coverPhoto: [
          { validator: validateRequire, trigger: 'change' }
        ]
      }
    }
  },
  methods: {
    handleImageChange(file) {
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          this.productForm.coverPhoto = e.target.result
        }
        reader.readAsDataURL(file.raw)
      }
    },
    handleImageRemove() {
      this.productForm.coverPhoto = ''
      this.imageFileList = []
    },
    submitForm() {
      this.$refs.productForm.validate((valid) => {
        if (valid) {
          this.$message({
            message: 'Product created successfully!',
            type: 'success',
            duration: 2000
          })
          console.log('Form Data:', this.productForm)
          setTimeout(() => {
            this.$router.push('/product/list')
          }, 2000)
        } else {
          this.$message({
            message: 'Please fill in all required fields correctly',
            type: 'error',
            duration: 2000
          })
          return false
        }
      })
    },
    cancelForm() {
      this.$confirm('Discard changes?', 'Warning', {
        confirmButtonText: 'Discard',
        cancelButtonText: 'Keep Editing',
        type: 'warning'
      }).then(() => {
        this.$router.push('/product/list')
      }).catch(() => {
        // Stay on form
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.product-form-container {
  padding: 40px 20px;
  max-width: 1000px;
  margin: 0 auto;

  .form-container {
    background: #fff;
    padding: 30px;
    border-radius: 2px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  }

  .form-main-container {
    width: 100%;
  }

  .image-upload-container {
    display: flex;
    align-items: flex-start;
    gap: 20px;

    .image-preview {
      width: 150px;
      height: 150px;
      border: 1px solid #dcdfe6;
      border-radius: 2px;
      overflow: hidden;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
  }

  .form-actions {
    text-align: center;
    margin-top: 30px;
    padding-top: 20px;
    border-top: 1px solid #ebeef5;

    .el-button {
      min-width: 100px;

      &:first-child {
        margin-right: 10px;
      }
    }
  }
}

::v-deep {
  .el-form-item {
    margin-bottom: 22px;
  }

  .el-input__inner,
  .el-textarea__inner {
    padding: 10px 15px;
  }
}
</style>
