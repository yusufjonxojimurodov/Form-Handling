import React from "react";
import { Modal, Form, Input, Button } from "antd";

const CreateBookFormComponent = ({ isOpen, onClose, onAdd }) => {
  const [form] = Form.useForm();

  const handleOk = () => {
    form
      .validateFields()
      .then((values) => {
        onAdd(values);
        form.resetFields();
        onClose();
      })
      .catch((info) => {
        console.log("Validate Failed:", info);
      });
  };

  return (
    <Modal
      title="Add New Book"
      open={isOpen}
      onCancel={onClose}
      footer={[
        <Button key="back" onClick={onClose}>
          Cancel
        </Button>,
        <Button key="submit" type="primary" onClick={handleOk}>
          Add
        </Button>,
      ]}>
      <Form form={form} layout="vertical" name="create_book_form">
        <Form.Item
          name="name"
          label="Book Name"
          rules={[{ required: true, message: "Please enter book name!" }]}>
          <Input />
        </Form.Item>
        <Form.Item
          name="author"
          label="Author"
          rules={[{ required: true, message: "Please enter author!" }]}>
          <Input />
        </Form.Item>
        <Form.Item
          name="description"
          label="Description"
          rules={[{ required: true, message: "Please enter description!" }]}>
          <Input.TextArea rows={3} />
        </Form.Item>
        <Form.Item
          name="image"
          label="Image URL"
          rules={[{ required: true, message: "Please enter image link!" }]}>
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default CreateBookFormComponent;
