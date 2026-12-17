import React, { useState } from 'react'
import { Button, Checkbox, Form, Input } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios'
import slugify from 'react-slugify';


const CreateVarient = () => {
    const [form] = Form.useForm();
    let dispatch=useDispatch()
    let user = useSelector(state=>state.userinfo.value)
    let [slug,setSlug]=useState('')
    let [image,setImage]=useState('')
    
    
   
    
  let navigate = useNavigate()
  const onFinish = async values => {
   
    
    let data = await axios.post('http://localhost:5000/api/v1/product/createvarient',
      {
        name: values.name,
        image:image,
        regularprice:values.regularprice,
        saleprice:values.saleprice,
      },
      {
        headers:{
          "Content-Type":"multipart/form-data"
        }
      }

    )
   
  
    if(data.data.success=="Varient Created"){
      toast.success("Varient Created")
       form.resetFields();

    }else if(data.data.error=="Varient Existed"){
      toast.error("Varient Existed")
    }

      console.log(data.data);
 
    
  }

  const onFinishFailed = errorInfo => {
    console.log('Failed:', errorInfo);
  };
  const handleImage=(e)=>{
    setImage(e.target.files[0]);
    
  }

  return (
     <Form
      
      form={form}
      name="basic"
      labelCol={{ span: 8 }}
      wrapperCol={{ span: 16 }}
      style={{ maxWidth: 600 }}
      initialValues={{ remember: true }}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
    >

    
      <Toaster position="bottom-center" />
      <h2 className='text-center text-3xl font-bold pt-2 pb-8'>Create Varient</h2>
      <Form.Item
        label="Name"
        name="name"
        rules={[{ required: true, message: 'Please input Product Name!' }]}>
        <Input onChange={(e)=>setSlug(e.target.value)}/>
      </Form.Item>


    
      <Form.Item
        label="Image"
        name="image"
        rules={[{ required: true, message: 'Please input Product Image!' }]}>
        <Input onChange={handleImage} type="file"/>
      </Form.Item> 

      <Form.Item
        label="Regular Price"
        name="regularprice"
        rules={[{ required: true, message: 'Please input Regular Price!' }]}>
        <Input />
      </Form.Item>
      <Form.Item
        label="Sale Price"
        name="saleprice"
        rules={[{ required: true, message: 'Please input Sale Price!' }]}>
        <Input />
      </Form.Item>

      

     


      <Form.Item label={null}>
        <Button type="primary" htmlType="submit">
          Create Product
        </Button>
      </Form.Item>
     
    </Form>
  )
}

export default CreateVarient